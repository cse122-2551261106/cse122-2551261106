# Bài 18: Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột

Bài viết giới thiệu món bông điên điển với bố cục 2 cột, chữ cái đầu rơi (drop cap) và hộp ẩm thực chia 2 cột.

## Cấu trúc thư mục

- `index.html`, `css/style.css`, `images/Diendien.jpg`

## Chức năng chính

- Tiêu đề `<h1>` chữ `#E65100` cỡ `30px` kèm `<span>` phụ (`display: block; font-size: 0.6em; font-weight: 400`).
- Khung `.cot-bai` dùng CSS Grid `2fr 1fr`, `gap: 24px` cho phần nội dung và ảnh minh họa.
- Drop cap `.cot-bai p:first-of-type::first-letter` chữ `#E65100`, cỡ `3rem`, chỉ áp dụng cho đoạn văn đầu tiên.
- Hộp `<aside>` chia danh sách `<ul>` thành 2 cột bằng `columns: 2`.

## Quy tắc nộp bài

- Nộp đúng cấu trúc `cse122-<2551261106>/ex18/` (chữ thường, tiếng Anh, không dấu).
- Nạp CSS qua `<link rel="stylesheet" href="css/style.css">`.
- Mở trực tiếp `ex18/index.html` hoặc chạy qua Live Server để kiểm tra.
