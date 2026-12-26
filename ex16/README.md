# Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)

Ứng dụng quản lý công việc bằng JavaScript với thao tác thêm mới, bật/tắt trạng thái hoàn thành (`done`), xoá và tự động đếm số việc còn lại.

## Cấu trúc thư mục

- `index.html`, `css/style.css`, `js/script.js` (không dùng ảnh ngoài)

## Chức năng chính

- Khung `.ung-dung` rộng `600px`, nền `#FFFFFF`, bo góc `12px`, `overflow: hidden`, đổ bóng `0 14px 34px rgba(0, 0, 0, 0.1)`.
- Thanh `<header>` nền `#6d28d9`, chữ `#FFFFFF`, `padding: 18px 24px`.
- Biểu mẫu `.thanh-nhap` hỗ trợ cả phím `Enter` và nút `Thêm` (`#6d28d9`), ô nhập `flex: 1`.
- Mục `li` / `li.done` có viền dưới `1px dashed #ede9fe`; khi hoàn thành tô nền `.o-kiem` `#6d28d9` và gạch ngang `.ten-viec`.
- Nút `.nut-xoa` nền `#fde2e2`, chữ `#b91c1c`, bo góc `6px`, `padding: 5px 12px`.

## Quy tắc nộp bài

- Nộp đúng cấu trúc `cse122-<mã sinh viên>/ex16/` (chữ thường, tiếng Anh, không dấu).
- Nạp CSS qua `<link rel="stylesheet" href="css/style.css">`, JS trước `</body>`.
- Mở trực tiếp `ex16/index.html` hoặc chạy qua Live Server để kiểm tra.
