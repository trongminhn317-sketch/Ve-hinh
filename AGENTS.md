# AGENTS.md: hướng dẫn cho AI lập trình (Codex…) làm việc trên repo Ve-hinh

## Dự án là gì

“Vẽ hình từ đề bài”: học sinh chụp hoặc gõ đề hình học phẳng (lớp chuyên, ôn HSG/VMO). AI đọc đề và viết danh sách lệnh dựng hình (tập con cú pháp GeoGebra). Trang tự dựng hình động, kéo thả được. Máy kéo thử các điểm tới 48 vị trí để kiểm tra từng giả thiết và kết luận của đề, rồi nhờ AI tự sửa nếu sai. Cuối cùng người dùng xuất file `.ggb`, ảnh PNG hoặc lệnh GeoGebra.

Người dùng là học sinh Việt Nam và dùng chủ yếu trên **điện thoại**. Toàn bộ giao diện, lời nhắn, chú thích trong code và lời dặn gửi AI đều viết bằng **tiếng Việt**. Giữ nguyên cách này.

## Cấu trúc

- `index.html`: **cả trang trong một file**, không có bước build, không dùng thư viện ngoài (chỉ có font Google). Gồm 5 khối `<script>`, mỗi khối mở đầu bằng chú thích tên:
  1. `engine.js`: đọc lệnh, dựng và tính lại hình (`build`, `recompute`, `dragTo`), kiểm tra hình bằng cách kéo thử (`checkFig`), xuất `.ggb` và lệnh GeoGebra. Đưa ra ngoài qua `window.Geo`.
  2. `gemini.js`: gọi Gemini. Có hai đường: **khoá riêng** của người dùng (lưu trong localStorage, gọi thẳng `generativelanguage.googleapis.com`) và **Gemini có sẵn** qua máy chủ `/api/gemini` khi người dùng chưa dán khoá. Hằng `REMOTE` là địa chỉ máy chủ Vercel dùng cho trang GitHub Pages; hiện đang để trống.
  3. `kimi.js`: gọi Kimi (Moonshot) trực tiếp hoặc qua OpenRouter, bằng khoá của người dùng.
  4. `ai-pick.js`: chọn AI (Gemini/Kimi), gộp lại thành `window.AI_PROVIDER = { label, fn, timed, timeAbout }`.
  5. `app.js`: giao diện, các lời dặn gửi AI (`RULES`, `FORMAT`, `CHECK_RULES`, `ASK_FIG_RULES`, `mainPrompt`, `repairPrompt`, `reviewPrompt`, `refinePrompt`, `colorPrompt`, `whyPrompt`), đọc câu trả lời (`sections`, `splitFigs`, `applyFinal`), luồng chạy (`runMain`, `autoFix`, `runRepair`, `runRefine`), vẽ SVG, kéo thả, vẽ thêm bằng tay, kiểu hình, xuất file.
- `api/gemini.js`: máy chủ nhỏ (Vercel Function, Node, ESM). Giữ khoá trong biến `GEMINI_API_KEY` và chuyển tiếp tới `streamGenerateContent` dạng SSE. Có giới hạn lượt theo máy/ngày (Upstash Redis nếu có, không thì đếm trong bộ nhớ), chỉ cho mô hình Flash/Hydrogen, kiểm tra Origin (CORS cho `https://trongminhn317-sketch.github.io`). GET trả về trạng thái và số lượt còn lại. Lỗi riêng của máy chủ có `error.code` dạng chữ: `server_quota`, `server_key`, `server_off`, `bad_request`, `origin`.
- `README.md`: cách cài trên Vercel, các biến môi trường.
- `ve-hinh-gemini.html`: bản cũ, **không sửa**.
- `test/`: Google giả, máy chủ thử và kiểm thử giao diện (xem bên dưới).

Trang này còn có bản chạy trong Claude (artifact). Ở đó `app.js` gọi AI qua `window.claude`. Đừng bỏ các nhánh `window.claude` / `inHost` trong `app.js`.

## Khuôn dạng câu trả lời của AI

Văn bản thuần, mỗi mục mở đầu bằng một dòng `@TÊN`, kết thúc bằng `@HET`:

```
@DE_BAI      chép lại đề
@PHAN_TICH   phân tích ngắn
@HOI         (tuỳ chọn) câu hỏi lại khi đề mơ hồ; khi đó để trống @LENH
@HINH <nhãn> (tuỳ chọn) đề cần nhiều hình: mỗi hình một khối @HINH + @KE_HOACH/@LENH/@KIEM_TRA, tối đa 4
@KE_HOACH    các bước dựng
@LENH        mỗi dòng: Tên = Lệnh ## tuỳ chọn (main, hide, dash, label, nolabel, at(x, y), #RRGGBB, w1–w8)
@MAU         (kiểu “Màu do AI chọn”) #RRGGBB | ý nghĩa
@KIEM_TRA    GT:/KL:/SAI:/CO_LE: <vị từ> | <ý nghĩa>   (máy kéo thử để kiểm tra)
@DE_SUA, @LENH_SUA, @KIEM_TRA_SUA   (tuỳ chọn) AI đề xuất sửa đề in sai
@HET
```

Thêm lệnh hay vị từ mới thì phải làm đủ ba chỗ: phần tính trong `engine.js` (bảng `CMD_NAMES` và hàm tính), phần xuất GeoGebra (file `.ggb` và lệnh Execute vẫn phải mở được trong GeoGebra Classic), và danh sách lệnh được phép trong `RULES` của `app.js`.

## Quy ước

- Giữ một file `index.html`, không thêm bước build hay thư viện. Code viết theo kiểu đang có (JS thuần, hàm nhỏ, chú thích tiếng Việt ngắn).
- Giao diện phải dùng tốt trên iPhone, Android (màn hình hẹp, chạm) và cả chế độ tối. CSS dùng các biến `--ink`, `--blue`, `--paper`… đã có.
- Không bao giờ ghi khoá API vào code hay log. Khoá của người dùng chỉ lưu trong localStorage và chỉ gửi tới nhà cung cấp AI họ chọn. Khoá của trang chỉ nằm trong biến môi trường Vercel.
- `localStorage` có thể bị chặn: luôn bọc trong `try/catch` như code hiện có.
- Đổi khuôn dạng lưu trong localStorage (`vehinh-geogebra-v1`) thì phải đọc được dữ liệu cũ.
- Lời nhắn cho người dùng: ngắn, rõ, tiếng Việt có dấu, nói người dùng cần làm gì tiếp.

## Kiểm tra trước khi xong việc

```bash
node test/check-scripts.mjs                       # cú pháp 5 khối script và api/gemini.js
node test/fake-google.mjs &                       # Google giả ở cổng 7801 (đề có TEST_HINH, TEST_HOI, TEST_503 cho kịch bản riêng)
GEMINI_API_BASE=http://127.0.0.1:7801 GEMINI_API_KEY=test-key LIMIT_PER_IP=50 node test/dev-server.mjs &   # trang + /api/gemini ở cổng 7800
python3 test/ui-smoke.py                          # cần Playwright; CHROME=/đường/dẫn nếu dùng Chrome có sẵn
```

Thêm tính năng mới thì thêm kịch bản vào `test/fake-google.mjs` và bước kiểm tra vào `test/ui-smoke.py`.

## Việc còn lại (theo thứ tự nên làm)

1. **Chạy thật trên Vercel với Gemini thật** (cần chủ repo tạo dự án và đặt `GEMINI_API_KEY`), rồi điền địa chỉ Vercel vào `REMOTE` trong `index.html` để trang GitHub Pages dùng chung AI có sẵn.
2. **Lệnh olympiad có sẵn** (học từ olyGeo): tiếp tuyến từ một điểm tới đường tròn, tâm và đường tròn bàng tiếp, tiếp điểm nội/bàng tiếp, đường đối trung và điểm Lemoine (`TriangleCenter(A, B, C, 6)`), liên hợp đẳng giác, đường tròn mixtilinear, đường tròn Euler. Lệnh GeoGebra không có sẵn thì khi xuất phải viết lại bằng lệnh GeoGebra cơ bản.
3. **Điều kiện cấu hình**: tam giác nhọn, điểm nằm giữa, nằm trong, tứ giác lồi, AB < AC. Khi dựng và khi `checkFig` kéo thử, chỉ dùng các vị trí thoả các điều kiện này, để máy không báo sai nhầm (ví dụ “H thuộc đoạn BC” chỉ đúng khi tam giác nhọn).
4. **Tiện ích nhỏ**: chọn đỉnh nằm trên cùng (xoay hình), nút bật/tắt hiện các đối tượng `## hide`.
5. (Để sau) **Bảng toạ độ phức và toạ độ barycentric** tính bằng ký hiệu cho từng điểm, dùng khi giải bằng toạ độ.

Mỗi việc nên làm thành một PR riêng, mô tả bằng tiếng Việt.
