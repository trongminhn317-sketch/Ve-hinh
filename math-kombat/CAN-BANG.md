# Cân bằng

Số liệu của bản 1.2, đo ngày 27 và 28/12/2026. Mọi con số của luật đấu nằm trong `js/core/data.js`. Tệp này ghi lại đã đo gì, đã đổi gì so với kế hoạch và vì sao.

## Đo thế nào

- Máy đấu với máy trên đúng luật của game, không phải bản mô phỏng rút gọn như trong kế hoạch. Máy chỉ bấm nút như người, có độ trễ phản xạ.
- Bước 1: chơi khoảng 6.600 trận, mỗi trận thay đổi ngẫu nhiên vài chỉ số của hai bên, rồi hồi quy để biết chỉnh chỉ số nào thì từng cặp nhúc nhích bao nhiêu.
- Bước 2: chọn bộ số tròn làm cả 10 cặp của năm người đầu gần 50% nhất mà phải đổi ít nhất.
- Bước 3: đấu thẳng thêm vài nghìn trận, chỉnh tiếp những cặp còn lệch. Soi riêng từng thứ như combo, lối đánh lười, chiêu cuối, chỗ nào hỏng thì sửa luật rồi đo lại. Xong mới khóa bộ số.
- Bước 4: đấu lại từ đầu bằng hạt giống mới với bộ số đã khóa. Lượt xác nhận đầu tiên cho thấy Euler và Gauss còn lép trước Cauchy (39%), nên chỉnh thêm ba số nhỏ: Euler thêm 20 máu, Gauss lướt nhanh hơn 1 khung, Cauchy lướt chậm hơn 1 khung. Sau đó đo lại toàn bộ lần nữa. Bảng dưới là kết quả của lần đo cuối đó.
- Bản 1.2 thêm Fermat mà không đụng tới luật của năm người cũ: cho 10 cặp cũ đấu lại bằng đúng hạt giống cũ ở máy dễ và máy vừa thì trận nào cũng ra y hệt bản trước. Vì vậy bảng 10 cặp giữ nguyên, chỉ đo thêm 5 cặp của Fermat, ghi ở mục riêng.

## Kết quả

Tỉ lệ thắng hiệp của người đứng trước, đo hai cấp máy: vừa và khó.

| Cặp | Máy vừa | Máy khó | Trung bình | Gộp mọi lượt đo |
|---|---|---|---|---|
| Pythagoras và Euler | 37% | 59% | 48% | **47%** |
| Pythagoras và Gauss | 52% | 57% | 55% | **57%** |
| Pythagoras và Cauchy | 39% | 53% | 46% | **48%** |
| Pythagoras và Dirichlet | 42% | 46% | 44% | **45%** |
| Euler và Gauss | 66% | 43% | 55% | **52%** |
| Euler và Cauchy | 50% | 55% | 52% | **48%** |
| Euler và Dirichlet | 49% | 50% | 49% | **49%** |
| Gauss và Cauchy | 46% | 55% | 50% | **48%** |
| Gauss và Dirichlet | 56% | 60% | 58% | **58%** |
| Cauchy và Dirichlet | 34% | 48% | 41% | **42%** |

Trung bình bốn cặp của mỗi người: Pythagoras 48%, Euler 52%, Gauss 50%, Cauchy 48%, Dirichlet 52%.

1.400 trận, 3.525 hiệp, mỗi cặp khoảng 353 hiệp nên mỗi con số trung bình còn sai lệch chừng 5 điểm. Cột cuối gộp thêm các lượt đo trước đó của những bộ số gần giống, quy về bộ số này, tổng cộng 16.522 hiệp, sai lệch chừng 3 điểm. Một hiệp dài trung bình 39 giây, hầu như không hiệp nào hết giờ.

Mục tiêu trong kế hoạch là hai bên ngang trình độ thì không cặp nào quá 60%. Theo cột gộp, cặp lệch nhất là Gauss thắng Dirichlet 58% số hiệp, kế đó là Dirichlet thắng Cauchy 58%. Tách riêng từng mức máy thì có cặp lệch hơn thế, ghi ở mục Chưa chắc.

## Fermat, người thứ sáu

Tỉ lệ thắng hiệp của Fermat trước từng người, gộp mọi lượt đo của bộ số đang dùng.

| Fermat gặp | Máy vừa | Máy khó | Trung bình |
|---|---|---|---|
| Pythagoras | 56% | 50% | **53%** |
| Euler | 46% | 58% | **52%** |
| Gauss | 57% | 55% | **56%** |
| Cauchy | 53% | 46% | **49%** |
| Dirichlet | 54% | 59% | **56%** |

2.364 hiệp, mỗi con số trung bình còn sai lệch chừng 5 điểm. Không cặp nào quá 60%, kể cả khi tách riêng từng mức máy. Tính chung Fermat thắng 53%, nhỉnh hơn năm người cũ một chút.

Bản đầu của Fermat lệch nặng ở máy khó: thắng Gauss 78% nhưng chỉ thắng Pythagoras 37%. Cách sửa là chỉnh **độ chính xác** chứ không hạ sát thương: chiêu của ông dễ tránh hơn, còn đã trúng thì vẫn đau như cũ. Bù lại hai đòn tay ra nhanh hơn để ông không chịu trận khi bị áp sát.

| Chỉ số | Bản đầu | Bản này | Tác dụng |
|---|---|---|---|
| Chiêu 1, bút bay | 20 ô mỗi giây | 17 ô mỗi giây | Thấy bút tới thì kịp nhảy hoặc quay lại chặn |
| Chiêu 2, lúc khóa đích | khung thứ 8 (bản W), 10 (bản E) | khung thứ 4 và 6 | Khóa sớm hơn, người bị nhắm có thêm 4 khung để rời chỗ |
| Chiêu 2 bản W, tia dừng ở đâu | hết sân | quá đích nửa ô | Lướt lùi kịp là ra khỏi tầm tia, trước kia lùi rồi vẫn nằm trên đường tia |
| Đòn E, khung ra đòn | 13 | 12 | Bớt lép khi bị áp sát, nhất là trước Pythagoras |
| Đòn ↓E, khung ra đòn | 10 | 8 | Kịp đánh rơi người nhảy vào |

Mọi con số sát thương, máu và thời gian hồi của Fermat giữ nguyên từ bản đầu.

## Mỗi người một lối đánh

| Nhân vật | Khoảng cách ưa thích (ô) | Thời gian trên không | Đòn thường | Ba chiêu | Chiêu cuối | Vật | Combo dài nhất mỗi trận |
|---|---|---|---|---|---|---|---|
| Pythagoras | 2 | 29% | 56% | 29% | 8% | 6% | 202 |
| Euler | 3 | 20% | 57% | 28% | 6% | 8% | 188 |
| Gauss | 4,5 | 21% | 54% | 36% | 3% | 6% | 213 |
| Cauchy | 0,8 | 24% | 54% | 30% | 4% | 12% | 185 |
| Dirichlet | 4 | 20% | 59% | 24% | 3% | 11% | 204 |
| Fermat | 2,8 | 21% | 49% | 36% | 6% | 6% | 201 |

## Đã đổi gì so với kế hoạch

| Nhân vật | Chỉ số | Kế hoạch | Bản này |
|---|---|---|---|
| Pythagoras | Máu | 950 | 990 |
|  | W, E, ↓E | 25, 60, 50 | 25, 56, 56 |
|  | Chiêu 1, hồi | 35 + 35 hoặc 75, 4 giây | 38 + 38 hoặc 80, 3 giây |
|  | Chiêu 2, hồi | 25 mỗi nốt, 5 giây | 22 mỗi nốt, 4 giây |
|  | Chiêu 3, hồi | 50, 9 giây | 50, 7 giây |
| Euler | Máu | 1000 | như cũ |
|  | W, E, ↓E | 30, 60, 50 | 25, 52, 46 |
|  | Chiêu 1, hồi | 50, 5 giây | 38, 3,4 giây |
|  | Chiêu 2 tại G và H, hồi | 40 và 80, 6 giây | 38 và 74, 4,5 giây |
|  | Chiêu 3, hồi | 10 giây | 8,7 giây |
| Gauss | Máu | 1000 | 950 |
|  | W, E, ↓E | 30, 65, 55 | 26, 58, 58 |
|  | Chiêu 1, hồi | 45 hoặc 65, 3 giây | 38 hoặc 55, 1,9 giây |
|  | Chiêu 2, hồi | 45 hoặc 85, 7 giây | 50 hoặc 85, 3,1 giây |
|  | Chiêu 3, hồi | 12 giây | 9,7 giây |
| Cauchy | Máu | 1000 | 1100 |
|  | W, E, ↓E | 30, 70, 55 | 40, 75, 68 |
|  | Tốc độ đi (ô mỗi giây) | 5 | 6 |
|  | Chiêu 1, hồi | 5 mỗi cú, 4 giây | 6 mỗi cú, 2,8 giây |
|  | Chiêu 2, hồi | phản tối đa 110, 7 giây | phản tối đa 110, 5 giây |
|  | Chiêu 3, hồi | 11 giây | 8,3 giây |
|  | ε của dãy Cauchy | 120 | 100 |
|  | Tầm Vật, sát thương | 0,8 ô, 70 | 1,2 ô, 90 |
| Dirichlet | Máu | 950 | 980 |
|  | W, E, ↓E | 35, 70, 55 | 28, 61, 52 |
|  | Chiêu 1, hồi | 30 mỗi con, 5 giây | 32 mỗi con, 3 giây |
|  | Chiêu 2, hồi | 9 giây | 6 giây |
|  | Chiêu 3, hồi, sống | 70 hoặc 45, 8 giây, 4 giây | 60 hoặc 36, 6,5 giây, 5 giây |
|  | Chiêu cuối | 250, 220, 190, 160 | như cũ |

Vì sao phải đổi nhiều: bộ số trong kế hoạch cân bằng cho bản mô phỏng rút gọn, chỉ tính vị trí ngang. Khi có nhảy, lướt, chặn, combo thật thì người bắn xa bị áp sát là thua, người áp sát thì thắng gần hết. Các thay đổi lớn:

- **Mức giảm trong combo** thành 100, 100, 80, 70, 60, 50, 40, 30, 20% và từ đòn thứ 5 mỗi đòn làm choáng ngắn dần, nên không ai bị nối mãi.
- **Pythagoras** lướt chậm hơn một chút, móc hất đau hơn, nốt đàn nhẹ hơn.
- **Euler** lướt vòng dài hơn nhưng được lướt thêm một lần trên không, vòng xoay ra thường xuyên hơn mà nhẹ hơn. Thành người canh nhịp, không phải người bắn một phát ăn nhiều.
- **Gauss** đòn E vươn xa 4 ô, xa nhất game, và lướt lùi dài. Cột đồng dư ra nhanh, hồi nhanh nhưng nhẹ. Chuỗi chỉ cộng thưởng cho 5 đòn đầu của mỗi combo để không lấy nửa thanh máu một lần.
- **Cauchy** nhiều máu nhất, đánh đau nhất, vật được từ xa hơn. Quả cầu của Chiêu 3 nổ ra cũng tính là một đòn, nên không còn combo 290 máu. Húc vai lướt đỡ được một đòn, chỉ mất 30% sát thương của đòn đó. Dãy ε chặt hơn một chút để đúng vai chống combo dài.
- **Dirichlet** đòn thường nhẹ đi, bẫy sống lâu hơn, lướt ngăn kéo xuyên người nhưng hồi chậm nhất.

## Combo

Đứng yên không chặn, dò mọi chuỗi nút bằng `tools/combo.mjs`.

| Nhân vật | Không có chiêu cuối | Có chiêu cuối |
|---|---|---|
| Pythagoras | 257 | 277 |
| Euler | 201 | 333 |
| Gauss | 274 | 323 |
| Cauchy | 269 | 315 |
| Dirichlet | 230 | 339 |
| Fermat | 232 | 280 |

Đối thủ có từ 950 đến 1100 máu, nên combo nặng nhất lấy hơn một phần tư máu một chút, có chiêu cuối thì chừng một phần ba. Gauss khi đã cộng đủ chuỗi 10 thì lên 333 và 381, đổi lại rất khó giữ được chuỗi đó.

## Chiêu cuối

Mỗi lần bấm chiêu cuối thì lời thêm bao nhiêu máu so với không bấm (`tools/ult.mjs`): lấy chênh lệch máu trong 5,5 giây sau khi bấm, trừ đi chênh lệch trong một quãng 5,5 giây bất kỳ. Số âm nghĩa là bấm còn thiệt hơn không bấm.

| Nhân vật | Máy vừa, trước khi sửa | Máy vừa, bản này | Máy khó, trước khi sửa | Máy khó, bản này |
|---|---|---|---|---|
| Pythagoras | 92 | 101 | 98 | 71 |
| Euler | 61 | 40 | 79 | 102 |
| Gauss | 54 | 48 | 4 | 36 |
| Cauchy | −44 | 33 | −10 | 17 |
| Dirichlet | −22 | 15 | −56 | −4 |
| Fermat | mới có ở bản 1.2 | 57 | mới có ở bản 1.2 | 28 |

Lần đo đầu cho thấy chiêu cuối của Cauchy chỉ trúng 4 trên 117 lần, của Dirichlet 6 trên 67 lần, nên hai luật được sửa:

- **Cauchy, Dấu bằng xảy ra.** Trước đây màn hình dừng lại ngay lúc bấm, đối thủ có thừa thời gian để nhảy, còn không thì đấm một cái là ngắt. Giờ lúc vung tay ông lì đòn: bị đánh vẫn túm, mỗi đòn chỉ mất 30% sát thương, và màn hình chỉ dừng khi đã túm được. Cách tránh vẫn như kế hoạch: nhảy. Vật ông trước cũng phá được.
- **Dirichlet, Năm nhịp, bốn chuồng.** Trước đây chuồng sáng lên rồi mà đối thủ vẫn kịp chạy ra. Giờ khi đối thủ đứng lại vào một chuồng đã đánh dấu thì cửa chuồng sập, chỉ còn cách chặn. Đánh trúng Dirichlet trước khi cửa sập thì chuông vẫn ngừng như kế hoạch, sập rồi thì chắc chắn nổ, đúng với điều nguyên lý bảo đảm. Chuông cũng điểm nhịp đầu sớm hơn.

Sau khi sửa, ai bấm chiêu cuối cũng có lời ở cả hai mức máy, trừ Dirichlet: có lời trước máy vừa, còn gặp máy khó thì chỉ hòa vốn (trước kia lỗ 56).

Đo lại ở bản 1.2, có thêm Fermat trong số đối thủ, máy vừa rồi tới máy khó: Pythagoras 103 và 101, Euler 51 và 126, Gauss 48 và 36, Cauchy 50 và 24, Dirichlet −1 và −24. Chiêu cuối của Dirichlet vẫn yếu nhất game.

## Lối đánh lười

Người chơi giả chỉ lặp một chiêu rồi gặp máy (`tools/spam.mjs`).

Mười lăm lối đánh lười cho cả sáu người, tức 90 cách, mỗi cách đấu 20 trận.

| Gặp máy | Lối lười thắng nhiều nhất | Tỉ lệ thắng hiệp | Số cách thắng trên 50% | Số cách thắng không quá 10% |
|---|---|---|---|---|
| Vừa | Cauchy, lướt rồi W W E | 48% | 0 | 72 |
| Khó | Cauchy, lướt rồi W W E | 29% | 0 | 81 |

Con số 48% dựa trên 50 hiệp nên có thể lệch 7 điểm; lượt đo của bản trước, cùng luật, ra 38%. Riêng Fermat thì không lối lười nào của ông thắng quá 19%.

Máy Dễ thì ngược lại, cố ý hiền: cứ lặp W hoặc chỉ dùng một chiêu thường đã thắng quá nửa số hiệp, để người mới có chỗ tập.

Không phải ngay từ đầu đã vậy. Máy vừa từng bị vài trò bắt nạt: Dirichlet chỉ bấm Chiêu 2 thắng 65% số hiệp, Gauss cứ sát là W thắng 59%, Cauchy lướt vào rồi W W E thắng 54%. Nặng nhất là Gauss đứng góc sân chỉ bấm Chiêu 2, hạ Pythagoras do máy cầm 40 trên 42 hiệp vì máy cứ đứng xa nhìn tới hết giờ; ở bản này cũng trò đó chỉ còn thắng 12 trên 32 hiệp. Giờ máy làm được ba việc:

- Đếm thói quen của đối thủ theo từng tầm đánh, thấy lặp nhiều thì chọn cách phạt.
- Riêng máy vừa, gặp người chỉ lặp một hai trò thì phản xạ nhanh lên và bớt đi bừa, hết lặp lại trở về như cũ.
- Đứng xa lâu mà chưa đánh trúng ai thì sốt ruột, tự lao vào tầm của mình.

Khi máy đấu máy, hai việc sau chỉ xảy ra dưới 0,5% thời gian nên hầu như không ảnh hưởng tới bảng cân bằng.

## Bản đồ sống

Đo riêng 600 trận khi bật bản đồ sống. Mỗi cặp chỉ khoảng 100 hiệp nên con số có thể lệch tới 10 điểm, bảng này chỉ để chắc là hiệu ứng bản đồ không làm hỏng cân bằng.

| Cặp | Bản đồ thường | Bản đồ sống |
|---|---|---|
| Pythagoras và Euler | 48% | 43% |
| Pythagoras và Gauss | 55% | 55% |
| Pythagoras và Cauchy | 46% | 51% |
| Pythagoras và Dirichlet | 44% | 47% |
| Euler và Gauss | 55% | 52% |
| Euler và Cauchy | 52% | 50% |
| Euler và Dirichlet | 49% | 50% |
| Gauss và Cauchy | 50% | 49% |
| Gauss và Dirichlet | 58% | 65% |
| Cauchy và Dirichlet | 41% | 44% |
| Fermat và Pythagoras | 53% | 45% |
| Fermat và Euler | 52% | 54% |
| Fermat và Gauss | 56% | 56% |
| Fermat và Cauchy | 49% | 57% |
| Fermat và Dirichlet | 56% | 50% |

## Chưa chắc

- Máy không phải người. Máy khó phản xạ đều và không nản, không bị bất ngờ. Người chơi thật có thể tìm ra cách đánh mà máy không nghĩ tới.
- Cauchy sống nhờ áp sát. Trong một bản thử, máy cầm Cauchy rụt rè hơn một chút thì cặp Cauchy và Dirichlet tụt từ khoảng 44% xuống 33%, dù luật không đổi.
- Lệch theo trình độ. Trung bình hai mức thì không cặp nào quá 60%, nhưng tính riêng từng mức (số đã gộp các lượt đo) thì có. Máy vừa: Dirichlet thắng Cauchy 64%, Euler thắng Pythagoras 62%. Máy khó: Gauss thắng Dirichlet 61%. Chỉnh cho mức này đều hơn thì mức kia lại lệch, nên bộ số được chọn theo trung bình.
- Chỉnh số xong nhớ chạy lại phần kiểm tra ghi trong `README.md`, và hai người chơi phải tải lại trang vì khác số là khác phiên bản.
