const formLich = document.getElementById("form-lich");
const inputNgay = document.getElementById("input-ngay");
const inputThang = document.getElementById("input-thang");
const inputNam = document.getElementById("input-nam");

const elNam = document.getElementById("nam");
const elThang = document.getElementById("thang");
const elNgay = document.getElementById("ngay");
const elThu = document.getElementById("thu");
const elLoiChao = document.getElementById("loi-chao");

const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function capNhatLoiChao() {
  const gio = new Date().getHours();
  if (gio < 12) {
    elLoiChao.textContent = "Chào buổi sáng!";
  } else if (gio < 18) {
    elLoiChao.textContent = "Chào buổi chiều!";
  } else {
    elLoiChao.textContent = "Chào buổi tối!";
  }
}

function laNgayHopLe(nam, thang, ngay) {
  const date = new Date(nam, thang - 1, ngay);
  return (
    date.getFullYear() === nam &&
    date.getMonth() === thang - 1 &&
    date.getDate() === ngay
  );
}

function hienThiToLich(nam, thang, ngay) {
  const date = new Date(nam, thang - 1, ngay);
  const thuText = dinhDangThu.format(date);

  elNam.textContent = nam;
  elThang.textContent = `Tháng ${thang}`;
  elNgay.textContent = ngay;
  elThu.textContent = thuText.charAt(0).toUpperCase() + thuText.slice(1);
}

// Khởi tạo ngày hiện tại của máy tính khi mở trang
const homNay = new Date();
const namHienTai = homNay.getFullYear();
const thangHienTai = homNay.getMonth() + 1;
const ngayHienTai = homNay.getDate();

inputNgay.value = ngayHienTai;
inputThang.value = thangHienTai;
inputNam.value = namHienTai;

hienThiToLich(namHienTai, thangHienTai, ngayHienTai);
capNhatLoiChao();

// Xử lý bấm nút "In lịch" không tải lại trang
formLich.addEventListener("submit", function (event) {
  event.preventDefault();

  const ngay = Number(inputNgay.value);
  const thang = Number(inputThang.value);
  const nam = Number(inputNam.value);

  if (!laNgayHopLe(nam, thang, ngay)) {
    alert("Ngày/Tháng/Năm không hợp lệ (ví dụ: không có ngày 30/02).");
    return;
  }

  hienThiToLich(nam, thang, ngay);
});
