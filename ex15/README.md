# Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

Mô phỏng máy tính bỏ túi hoạt động thực tế với bàn phím lưới CSS Grid 4 cột × 5 hàng và xử lý biểu thức toán học bằng JavaScript.

## Cấu trúc thư mục
- `index.html`, `css/style.css`, `js/script.js` (không dùng ảnh ngoài)

## Chức năng chính
- Vỏ máy tính `.may-tinh` rộng `320px`, nền `#111827`, bo góc `16px`, đổ bóng `0 20px 50px rgba(0, 0, 0, 0.5)`.
- Màn hình `.man-hinh` nền `#022c22`, chữ `#4ade80`, phông `"Courier New", monospace`, căn phải, gồm 2 dòng `.phep-tinh` và `.ket-qua` (`34px`).
- Bàn phím `.luoi-phim` lưới `repeat(4, 1fr)`, `gap: 9px`, nút `.rong` chiếm 2 cột (`grid-column: span 2`), phân màu `.so` (`#25313f`), `.op` (`#0d6efd`), `.bang` (`#16a34a`), `.xoa` (`#dc2626`).
- Xử lý bấm nút và phím tắt bằng JS, tính giá trị biểu thức an toàn không tải lại trang.

## Quy tắc nộp bài
- Nộp đúng cấu trúc `cse122-<mã sinh viên>/ex15/` (chữ thường, tiếng Anh, không dấu).
- Nạp CSS qua `<link rel="stylesheet" href="css/style.css">`, JS trước `</body>`.
- Mở trực tiếp `ex15/index.html` hoặc chạy qua Live Server để kiểm tra.
