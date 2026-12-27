# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

Minh họa kỹ thuật Dark / Light Theme bằng biến CSS (`:root` và `body.toi`), nút gạt trượt và hiệu ứng `transition` mượt mà.

## Cấu trúc thư mục

- `index.html`, `css/style.css`, `js/script.js` (không dùng ảnh ngoài)

## Chức năng chính

- Hệ biến màu `:root` (Sáng: `--nen: #ffffff`, `--chu: #0f172a`, `--the: #f1f5f9`, `--vien: #e2e8f0`, `--nhan: #2563eb`) và ghi đè trong `body.toi` (Tối: `#0f172a`, `#e2e8f0`, `#1e293b`, `#334155`, `#60a5fa`).
- Thanh `.thanh-dau` gồm tiêu đề và nút gạt `.cong-gat` kích thước `64px × 32px`, bo tròn `999px`, chấm tròn `::after` trượt bằng `transform: translateX(...)`.
- 3 thẻ `<article class="the">` giải thích nguyên lý biến CSS, chuyển đổi bằng JS và chuyển màu mượt, kèm dòng trạng thái ở cuối trang.
- JS bật/tắt class `.toi` trên `<body>` và đồng bộ `aria-checked` cùng nội dung trạng thái.

## Quy tắc nộp bài

- Nộp đúng cấu trúc `cse122-<mã sinh viên>/ex22/` (chữ thường, tiếng Anh, không dấu).
- Nạp CSS qua `<link rel="stylesheet" href="css/style.css">`, JS trước `</body>`.
- Mở trực tiếp `ex22/index.html` hoặc chạy qua Live Server để kiểm tra.
