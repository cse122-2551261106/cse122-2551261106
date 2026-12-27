const congGat = document.getElementById("cong-gat");
const trangThai = document.getElementById("trang-thai");

function capNhatTrangThai() {
  const dangToi = document.body.classList.contains("toi");
  congGat.setAttribute("aria-checked", String(dangToi));
  trangThai.textContent = dangToi
    ? "Đây là giao diện ở chế độ TỐI (đang bật)."
    : "Đây là giao diện ở chế độ SÁNG (đang tắt).";
}

congGat.addEventListener("click", () => {
  document.body.classList.toggle("toi");
  capNhatTrangThai();
});

capNhatTrangThai();
