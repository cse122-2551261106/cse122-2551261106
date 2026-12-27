# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

Thư viện 6 bức ảnh danh thắng trên lưới 3 cột với hiệu ứng phóng to mượt mà khi rê chuột và lớp phủ chú thích gradient ở đáy khung.

## Cấu trúc thư mục

- `index.html`, `css/style.css`, `images/1-vinh-ha-long.jpg` ... `images/6-phong-nha.jpg`

## Chức năng chính

- Lưới `.luoi-anh` tối đa `1000px`, chia `repeat(3, 1fr)`, `gap: 16px`.
- Ô `.o-anh` bo góc `12px`, `position: relative`, `overflow: hidden`, đổ bóng mềm để giữ ảnh không tràn viền khi phóng to.
- Ảnh `.o-anh img` cao `180px`, `object-fit: cover`, mặc định `scale(1.02)` và chuyển sang `scale(1.12)` khi `.o-anh:hover img` (`transition: transform 0.4s ease`).
- Lớp phủ `.lop-phu` đặt tại `inset: auto 0 0 0`, chữ `#FFFFFF`, nền `linear-gradient(transparent, rgba(0, 0, 0, 0.75))`.

## Quy tắc nộp bài

- Nộp đúng cấu trúc `cse122-<mã sinh viên>/ex23/` (chữ thường, tiếng Anh, không dấu).
- Nạp CSS qua `<link rel="stylesheet" href="css/style.css">`.
- Mở trực tiếp `ex23/index.html` hoặc chạy qua Live Server để kiểm tra.
