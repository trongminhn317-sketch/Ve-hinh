# Vẽ hình từ đề bài

Chụp hoặc gõ đề hình học, AI đọc đề và dựng hình động (kéo thả được), rồi tải file GeoGebra.

- `index.html`: cả trang web trong một file. Mở thẳng, qua GitHub Pages hay qua Vercel đều được.
- `api/gemini.js`: máy chủ nhỏ chạy trên Vercel, giữ khoá Gemini để **ai mở trang cũng dùng được AI mà không cần dán khoá**. Cách này giống olyGeo: khoá nằm trên máy chủ, trình duyệt không thấy khoá.

Người dùng đã dán khoá Gemini riêng trong “Cài đặt Gemini” thì trang gọi thẳng Google bằng khoá đó, không tính lượt của trang.

## Cài AI có sẵn trên Vercel (miễn phí, làm một lần)

1. **Lấy khoá Gemini:** vào [aistudio.google.com/apikey](https://aistudio.google.com/apikey) → *Create API key*. Nên tạo khoá trong một dự án **không bật thanh toán**: hết lượt miễn phí thì Google chỉ báo hết lượt, không bao giờ trừ tiền.
2. **Tạo tài khoản Vercel:** vào [vercel.com/signup](https://vercel.com/signup) → *Continue with GitHub* (gói Hobby, miễn phí).
3. **Đưa repo lên Vercel:** *Add New… → Project* → chọn repo **Ve-hinh** → *Import*.
   - *Framework Preset*: để **Other**, không cần lệnh build.
   - Mở *Environment Variables*, thêm `GEMINI_API_KEY` = khoá vừa lấy.
   - Bấm *Deploy*.
4. **Mở trang:** Vercel cho một địa chỉ dạng `https://ve-hinh-….vercel.app`. Mở địa chỉ đó: mục “Cài đặt Gemini” sẽ ghi **có sẵn · còn … lượt hôm nay**.
5. **Từ nay:** mỗi lần đẩy code lên nhánh `main`, Vercel tự cập nhật trang.

### Tuỳ chọn

- **Đếm lượt cho chính xác:** không cài gì thêm thì máy chủ đếm lượt trong bộ nhớ, chỉ gần đúng (máy chủ khởi động lại là đếm lại từ đầu). Muốn đếm chính xác: trong dự án Vercel mở *Storage* (hoặc *Marketplace*) → **Upstash for Redis** (gói miễn phí) → *Connect* vào dự án → *Redeploy*. Máy chủ tự nhận các biến `KV_REST_API_URL`, `KV_REST_API_TOKEN` (hoặc `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`).
- **Cho trang GitHub Pages dùng chung AI có sẵn:** điền địa chỉ Vercel vào dòng `const REMOTE = '';` trong `index.html` (ví dụ `const REMOTE = 'https://ve-hinh-abc.vercel.app';`). Máy chủ đã cho phép trang `https://trongminhn317-sketch.github.io` gọi tới.

## Biến môi trường

| Biến | Bắt buộc | Ý nghĩa |
| --- | --- | --- |
| `GEMINI_API_KEY` | có | Khoá Gemini của máy chủ |
| `LIMIT_PER_IP` | không | Số lượt mỗi máy (địa chỉ IP) mỗi ngày, mặc định 40 |
| `LIMIT_PER_DAY` | không | Tổng số lượt của mọi người mỗi ngày, mặc định 1000 |
| `ALLOWED_ORIGINS` | không | Các trang khác được gọi máy chủ, cách nhau bằng dấu phẩy. Mặc định `https://trongminhn317-sketch.github.io`; trang trên chính máy chủ Vercel luôn được gọi |
| `GEMINI_MODELS` | không | Chỉ cho dùng đúng các mô hình này (cách nhau bằng dấu phẩy), mô hình đầu là mặc định |

Một ngày tính theo giờ Việt Nam. Mỗi lần trang gọi AI (vẽ, tự sửa, chỉnh hình, tô màu, hỏi “vì sao”) tính một lượt; lần nào Google báo lỗi (quá tải, hết lượt trong phút) thì không tính.

## Máy chủ làm gì

- Chỉ cho gọi các bản Gemini nhanh có gói miễn phí (Flash, Flash-Lite, Hydrogen). Khoá có lỡ bật thanh toán thì người lạ cũng không gọi được mô hình đắt tiền.
- Mỗi máy có hạn mức lượt mỗi ngày, cả trang có hạn mức tổng. Máy chủ không lưu địa chỉ IP thật, chỉ lưu mã băm của IP kèm ngày.
- Chỉ nhận yêu cầu từ chính trang và các trang trong `ALLOWED_ORIGINS`. Mỗi lần gửi tối đa 2 ảnh, ảnh dưới khoảng 3 MB (trang tự nén ảnh lớn).
- Đề và ảnh chỉ đi qua máy chủ tới Google, máy chủ không lưu lại.

## Học theo olyGeo

- **Hỏi lại khi đề mơ hồ:** ảnh mờ hoặc đề thiếu dữ kiện quyết định hình thì AI hỏi lại trước khi vẽ. Bạn trả lời rồi vẽ, hoặc bấm “Bỏ qua, cứ vẽ”.
- **Nhiều hình:** đề có nhiều trường hợp, hoặc mỗi câu cần một hình riêng, thì AI vẽ tối đa 4 hình. Bạn chọn hình ngay trên khung hình. Mỗi hình được kiểm tra và tự sửa riêng.
- **Xem lại hình trước:** sau mỗi lần vẽ hay chỉnh hình, hình cũ vẫn còn. Bạn xem lại để so sánh rồi giữ hình mình thích.
