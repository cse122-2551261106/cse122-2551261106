# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

Trang thử nghiệm 13 hiệu ứng ảnh hiện đại thay thế IE Filter cũ bằng CSS3 Filter, Transform và SVG Filter.

## Cấu trúc thư mục

- `index.html`, `css/style.css`, `js/script.js`, `images/hoahong.gif`

## Chức năng chính

- Khung `.khung-anh` nền `#1c2226`, bo góc `12px`, hiển thị `images/hoahong.gif` và dòng chữ `Special For You` chuyển sắc vàng ánh kim (`background-clip: text`).
- Thanh `.thanh-nut` gồm 13 hiệu ứng: `Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`.
- Bộ lọc SVG `<filter id="song">` (`feTurbulence` + `feDisplacementMap`) kết hợp `skewX(6deg)` cho hiệu ứng `Wave`.
- Mặc định chọn `Gray` (`grayscale(1)`); khi bấm nút sẽ tô sáng `#0d6efd` và chuyển đổi hiệu ứng mượt mà bằng `transition`.

## Quy tắc nộp bài

- Nộp đúng cấu trúc `cse122-<2551261106>/ex20/` (chữ thường, tiếng Anh, không dấu).
- Nạp CSS qua `<link rel="stylesheet" href="css/style.css">`, JS trước `</body>`.
- Mở trực tiếp `ex20/index.html` hoặc chạy qua Live Server để kiểm tra.
