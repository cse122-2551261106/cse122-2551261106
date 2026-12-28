# Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

Bảng giá khoá học 3 gói (Starter, Pro, Team) trên lưới CSS Grid với gói Pro ở giữa được làm nổi bật và nút CTA thẳng hàng ở đáy.

## Cấu trúc thư mục

- `index.html`, `css/style.css` (không dùng ảnh ngoài)

## Chức năng chính

- Lưới `.plans` 3 cột `repeat(3, 1fr)`, `gap: 20px`, `align-items: stretch` để 3 thẻ cao bằng nhau.
- Thẻ chuẩn `.plan` nền `#FFFFFF`, viền `#e2e8f0`, bo góc `14px`, dùng Flexbox dọc với `.features` có `flex: 1` để đẩy nút xuống đáy.
- Gói nổi bật `.plan.hot` có viền `2px solid #4f46e5`, nhấc cao `transform: translateY(-10px)`, đổ bóng `0 18px 40px rgba(79, 70, 229, 0.22)` và nút `.btn-primary` nền `#4f46e5`.
- Nhãn `.tag` nền `#eef2ff`, chữ `#4338ca`, bo tròn `999px`; giá `.price` cỡ `36px` đậm `800` kèm đơn vị `<span>` cỡ `14px` màu `#64748b`.
- Responsive `@media (max-width: 768px)` chuyển về 1 cột và bỏ `translateY` của gói Pro.

## Quy tắc nộp bài

- Nộp đúng cấu trúc `cse122-<mã sinh viên>/ex24/` (chữ thường, tiếng Anh, không dấu).
- Nạp CSS qua `<link rel="stylesheet" href="css/style.css">`.
- Mở trực tiếp `ex24/index.html` hoặc chạy qua Live Server để kiểm tra.

