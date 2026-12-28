# Math Kombat

Game đối kháng 2D trên trình duyệt. Sáu nhà toán học, mỗi chiêu là một định lý. Chạy trên máy tính và điện thoại, không cần cài gì.

## Chơi

Mở `index.html` qua một địa chỉ web (GitHub Pages là đủ). Muốn chạy thử trên máy: đứng trong thư mục này, gõ `npx serve` rồi mở địa chỉ nó in ra. Mở thẳng tệp từ ổ đĩa thì trình duyệt chặn.

| Chế độ | Nội dung |
|---|---|
| Đấu với máy | 3 mức, lần đầu mở là mức Dễ, xong trận có nút đổi mức. Mức Vừa và Khó nhớ thói quen của bạn |
| Chơi với bạn bè | Tạo phòng, gửi đường dẫn, mã 5 ký tự hoặc mã QR |
| Hai người một máy | Chung bàn phím hoặc tay cầm |
| Vượt ải | 7 trận liên tiếp, khó dần |
| Luyện tập | Học chơi từng người: 7 bài điều khiển, 8 bài chiêu, 4 combo rồi một trận thử. Mỗi bài có mẫu chạy bên cạnh, nút cần bấm sáng lên, bấm sai thì được nhắc sai ở đâu. Mục Tập tự do hiện số khung, sát thương, vùng trúng |
| Sổ định lý | Xem thử từng chiêu cùng công thức và lời giải thích |

## Phím mặc định (đổi được trong Cài đặt)

| Việc | Một người | Hai người: bên trái | Hai người: bên phải |
|---|---|---|---|
| Đi, nhảy, xuống | ← → ↑ ↓ | A D W S | ← → ↑ ↓ |
| Đòn nhẹ W, đòn mạnh E | W, E | F, G | K, L |
| Chiêu 1, 2, 3 | A, S, D | R, T, Y | I, O, P |
| Bản E của chiêu | giữ Shift, hoặc Z X C | giữ B | giữ dấu chấm |
| Chiêu cuối, Bung ra | R | V | / |
| Lướt | Cách | H | ; |

Chặn: giữ phím lùi. Điện thoại: cần trái để đi, nút tròn bên phải để đánh, chạm nút chiêu là bản W, quẹt nhanh từ nút lên trên là bản E.

## Chơi với bạn bè hoạt động thế nào

- Hai máy nối thẳng với nhau bằng WebRTC. Máy chủ công cộng của PeerJS chỉ dùng để hai máy tìm thấy nhau, có đường dự phòng qua WebTorrent. Không có tài khoản, không lưu gì trên máy chủ.
- Mỗi máy tự tính trận đấu, chỉ gửi nút bấm cho nhau. Đoán trước nút của bạn, đoán sai thì quay lại khung đó tính lại. Hai bên so tổng kiểm tra liên tục để chắc là cùng một trận.
- Hai người phải cùng một phiên bản game. Khác phiên bản thì phòng báo rõ và nhắc tải lại trang.
- Một số mạng 4G hoặc mạng trường, công ty chặn nối thẳng. Khi đó game đi vòng qua máy chuyển tiếp công cộng; nếu vẫn không được, cả hai thử chung một Wi-Fi.

## Đưa lên mạng

Đây là trang tĩnh, đặt ở đâu cũng chạy, miễn là địa chỉ `https` (trình duyệt chỉ cho nối hai máy qua `https`).

- GitHub Pages: gộp vào nhánh đang phát hành thì game nằm ở `/math-kombat/` của trang đó.
- Chưa gộp thì dùng tạm `https://rawcdn.githack.com/<chủ>/<kho>/<mã commit đầy đủ>/math-kombat/index.html`. Địa chỉ ghim theo một commit nên ai mở cũng nhận đúng một bản. Lần đầu có trang thông báo, bấm "Open the page" là vào.
- Từ bản 2, link ghim tự chuyển sang bản mới nhất lúc mở (xem `js/ban.js`), nên chỉ cần đưa một link. Mỗi lần đăng: tăng `BAN` trong `js/ban.js`, commit và đẩy, rồi ghi `<số bản> <mã commit vừa đẩy>` vào `ban.txt` và đẩy thêm một commit nữa. Đừng xóa nhánh hay `ban.txt`, link cũ cần chúng để tìm bản mới.
- Đừng mời bạn bằng địa chỉ theo tên nhánh (`raw.githack.com`): vài phút sau mỗi lần cập nhật nó có thể trả lẫn tệp cũ, hai máy khác bản thì phòng không cho đấu.

## Thư mục

| Thư mục | Nội dung |
|---|---|
| `js/core` | Luật đấu. Toàn số nguyên, 60 khung mỗi giây, cùng đầu vào thì luôn cùng kết quả. Mọi con số nằm trong `data.js` |
| `js/ai` | Máy đấu: thử trước nhiều cách đi bằng chính luật đấu, có phản xạ trễ như người, nhớ thói quen của đối thủ |
| `js/gfx` | Vẽ bằng WebGL: nhân vật giấy cắt, 5 sàn, hiệu ứng chiêu |
| `js/audio` | Tiếng và nhạc, tổng hợp ngay trong trình duyệt |
| `js/net` | Phòng, nối máy, quay lại khung |
| `js/ui`, `js/game` | Màn hình, nút bấm, vòng lặp trận đấu |
| `tools` | Kiểm tra luật, máy đấu máy để cân bằng |

Cân bằng được đo thế nào và đã đổi những số nào so với kế hoạch: xem `CAN-BANG.md`.

## Kiểm tra sau khi sửa

```
npm test                                  # luật đấu, nút chạm, cùng đầu vào cùng kết quả, mọi bài học đều làm được
node tools/test-net.mjs 2                 # hai máy qua mạng giả lập: trễ, mất gói
node tools/balance.mjs 24 2 0             # tỉ lệ thắng của 15 cặp, 24 trận mỗi cặp, máy cấp 2
node tools/spam.mjs 2 1                   # có lối đánh lười nào thắng được máy không
node tools/ult.mjs 1 16                   # chiêu cuối của từng người đáng giá bao nhiêu máu
node tools/combo.mjs                      # dò combo đau nhất của từng nhân vật, báo nếu vượt mức
node tools/solve-combos.mjs --save        # chỉnh số xong thì tính lại nhịp bấm của các combo mẫu
node tools/preload.mjs                    # chạy lại khi thêm hoặc bớt tệp js
```

Phông chữ: Be Vietnam Pro, Dela Gothic One, STIX Two Text, giấy phép SIL OFL 1.1 trong `fonts/OFL.txt`. Phần còn lại tự viết, không dùng thư viện ngoài.
