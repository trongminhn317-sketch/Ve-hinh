# Bộ sách toán tự học

Bốn cuốn: Số học (`sh`), Đại số (`ds`), Tổ hợp (`th`), Hình học (`hh`). Nội dung viết bằng Markdown có quy ước riêng, hình học dựng bằng toạ độ tính được nên có thể kiểm tra bằng số.

- `noi-dung/<mã>/NN-ten.md`: mỗi tệp một chương.
- `hinh/<mã>.py`: hình của cuốn sách, dùng `cong-cu/hinh.py`.
- `cong-cu/lam_sach.py <mã> <thư mục xuất> [chương]`: tạo PDF, và JSON cho trang web.
- `cong-cu/kiem_katex.js <tệp json>`: kiểm tra mọi công thức hiển thị được bằng KaTeX.

Cần pdflatex với gói `vntex` và Python 3.

Quy ước soạn: xem đầu tệp `cong-cu/doc_noi_dung.py`.
