# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas

Cổng thông tin 4 vùng thay thế `<frameset>` bằng CSS Grid Areas, hỗ trợ gộp 1 cột trên thiết bị di động.

## Cấu trúc thư mục

- `index.html`, `css/style.css`, `images/LogoTT.gif`, `images/Nen_banner.jpg`, `images/Qcao01.gif`, `images/Qcao02.gif`

## Chức năng chính

- Khung `.khung-4-vung` chia cột `200px 1fr 160px` với `grid-template-areas: "banner banner banner" "menu main qc"`.
- Vùng `.banner` (`grid-area: banner`) nền `#C62828` kết hợp `Nen_banner.jpg`, dùng Flexbox căn giữa `LogoTT.gif` và tiêu đề.
- Vùng `.menu-doc` (`grid-area: menu`) chuyển sắc `#C62828` → `#8E0000`, các liên kết `display: block` có viền dưới mờ.
- Vùng `<main>` (`grid-area: main`) nền `#FFFFFF` chứa `.hop-vang` (`#FFE082`) và `.khung-nd`; vùng `.quang-cao` (`grid-area: qc`) xếp dọc `Qcao01.gif`, `Qcao02.gif`.
- Quy tắc `@media (max-width: 820px)` gộp bố cục về 1 cột trên màn hình nhỏ.

## Quy tắc nộp bài

- Nộp đúng cấu trúc `cse122-<mã sinh viên>/ex21/` (chữ thường, tiếng Anh, không dấu).
- Nạp CSS qua `<link rel="stylesheet" href="css/style.css">`.
- Mở trực tiếp `ex21/index.html` hoặc chạy qua Live Server để kiểm tra.
