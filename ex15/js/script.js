const elPhepTinh = document.getElementById("phep-tinh");
const elKetQua = document.getElementById("ket-qua");
const luoiPhim = document.getElementById("luoi-phim");

let bieuThuc = "";

function capNhatManHinh(ketQuaText) {
  elPhepTinh.textContent = bieuThuc || "\u00A0";
  if (ketQuaText !== undefined) {
    elKetQua.textContent = ketQuaText;
  }
}

function tinhBieuThuc(chuoi) {
  const chuanHoa = chuoi
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-");

  if (!/^[0-9+\-*/.%()\s]+$/.test(chuanHoa)) {
    throw new Error("Biểu thức không hợp lệ");
  }

  const ketQua = Function(`"use strict"; return (${chuanHoa});`)();

  if (typeof ketQua !== "number" || !Number.isFinite(ketQua)) {
    throw new Error("Lỗi phép tính");
  }

  return Number(ketQua.toFixed(10));
}

function xuLyBamPhim(value, action) {
  if (action === "clear") {
    bieuThuc = "";
    capNhatManHinh("0");
    return;
  }

  if (action === "equal") {
    if (!bieuThuc.trim()) return;
    try {
      const ketQua = tinhBieuThuc(bieuThuc);
      capNhatManHinh(ketQua);
      bieuThuc = String(ketQua);
    } catch {
      capNhatManHinh("Lỗi");
    }
    return;
  }

  if (value !== undefined) {
    bieuThuc += value;
    capNhatManHinh();
  }
}

luoiPhim.addEventListener("click", (event) => {
  const nut = event.target.closest("button");
  if (!nut) return;

  xuLyBamPhim(nut.dataset.value, nut.dataset.action);
});
document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (/^[0-9.()+%\-]$/.test(key)) {
    xuLyBamPhim(key);
  } else if (key === "*") {
    xuLyBamPhim("×");
  } else if (key === "/") {
    event.preventDefault();
    xuLyBamPhim("÷");
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    xuLyBamPhim(undefined, "equal");
  } else if (key === "Escape" || key.toLowerCase() === "c") {
    xuLyBamPhim(undefined, "clear");
  } else if (key === "Backspace") {
    bieuThuc = bieuThuc.slice(0, -1);
    capNhatManHinh();
  }
});
