# Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

Biểu mẫu đăng ký tài khoản kiểm tra dữ liệu phía trình duyệt với phản hồi viền và thông báo lỗi/hợp lệ theo thời gian thực.

## Cấu trúc thư mục

- `index.html`, `css/style.css`, `js/script.js` (không dùng ảnh ngoài)

## Chức năng chính

- Khung `.the-dk` rộng `560px`, nền `#FFFFFF`, viền `#fed7aa`, bo góc `12px` trên nền trang `#fff7ed`.
- Trạng thái lỗi `input.loi` viền `2px solid #dc2626`, nền `#fef2f2` kèm thông báo `.tb.loi` chữ `#dc2626`.
- Trạng thái hợp lệ `input.ok` viền `2px solid #16a34a`, nền `#ffffff` kèm thông báo `.tb.ok` chữ `#16a34a`.
- Nút đăng ký nền `#c2410c`, chữ `#FFFFFF`, rộng `100%`, bo góc `8px`.
- Kiểm tra họ tên (>= 2 ký tự), email (regex + phân biệt thiếu `@`/tên miền), mật khẩu (>= 6 ký tự) và xác nhận mật khẩu khớp nhau ngay khi gõ (`input`) và khi `submit`.

## Quy tắc nộp bài

- Nộp đúng cấu trúc `cse122-<mã sinh viên>/ex17/` (chữ thường, tiếng Anh, không dấu).
- Nạp CSS qua `<link rel="stylesheet" href="css/style.css">`, JS trước `</body>`.
- Mở trực tiếp `ex17/index.html` hoặc chạy qua Live Server để kiểm tra.
