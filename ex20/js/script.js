const thanhNut = document.getElementById("thanh-nut");
const anhMau = document.getElementById("anh-mau");
const cacNut = thanhNut.querySelectorAll(".nut");

const danhSachClassHieuUng = [
  "eff-gray",
  "eff-xray",
  "eff-invert",
  "eff-fliph",
  "eff-flipv",
  "eff-glow",
  "eff-shadow",
  "eff-bold-shadow",
  "eff-drop-shadow",
  "eff-blur",
  "eff-wave",
  "eff-mask",
  "eff-alpha",
];

thanhNut.addEventListener("click", (event) => {
  const nut = event.target.closest(".nut");
  if (!nut) return;

  const effect = nut.dataset.effect;
  if (!effect) return;

  cacNut.forEach((btn) => btn.classList.remove("active"));
  nut.classList.add("active");

  anhMau.classList.remove(...danhSachClassHieuUng);
  anhMau.classList.add(`eff-${effect}`);
});
