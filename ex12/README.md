# Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

Mô phỏng tờ lịch vạn niên hiển thị thứ trong tuần, lời chào theo buổi và biểu mẫu tra cứu không tải lại trang.

## Cấu trúc thư mục
- `index.html`, `css/style.css`, `js/script.js`, `images/Nen.gif`

## Chức năng chính
- Tính thứ tiếng Việt bằng `new Date()` và `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`.
- Hiển thị lời chào theo giờ hệ thống (`Chào buổi sáng!`, `Chào buổi chiều!`, `Chào buổi tối!`).
- Xử lý `submit` biểu mẫu với `event.preventDefault()` để cập nhật lịch tức thì.

## Quy tắc nộp bài
- Nộp trong repo `cse122-<mã sinh viên>/ex12/` (chữ thường, tiếng Anh, nối gạch ngang, không dấu).
- Nạp CSS qua `<link rel="stylesheet" href="css/style.css">`, JS trước `</body>`, ảnh dùng đường dẫn tương đối.
- Chạy bằng Live Server hoặc mở trực tiếp `ex12/index.html` trên trình duyệt.
