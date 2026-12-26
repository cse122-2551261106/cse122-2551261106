const formViec = document.getElementById("form-viec");
const inputViec = document.getElementById("input-viec");
const danhSachEl = document.getElementById("danh-sach-viec");
const demViecEl = document.getElementById("dem-viec");

let danhSachViec = [
  { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, ten: "Làm bài tập CSS Grid", done: false },
  { id: 3, ten: "Quay video OBS nộp bài", done: false },
];

function capNhatBoDem() {
  const soChuaXong = danhSachViec.filter((viec) => !viec.done).length;
  demViecEl.textContent = `Còn ${soChuaXong} việc chưa hoàn thành`;
}

function renderDanhSach() {
  danhSachEl.innerHTML = "";

  danhSachViec.forEach((viec) => {
    const li = document.createElement("li");
    if (viec.done) {
      li.classList.add("done");
    }

    const nutKiem = document.createElement("button");
    nutKiem.type = "button";
    nutKiem.className = "o-kiem";
    nutKiem.setAttribute("aria-label", "Đánh dấu hoàn thành");
    nutKiem.addEventListener("click", () => {
      viec.done = !viec.done;
      renderDanhSach();
    });

    const spanTen = document.createElement("span");
    spanTen.className = "ten-viec";
    spanTen.textContent = viec.ten;

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";
    nutXoa.addEventListener("click", () => {
      danhSachViec = danhSachViec.filter((item) => item.id !== viec.id);
      renderDanhSach();
    });

    li.append(nutKiem, spanTen, nutXoa);
    danhSachEl.appendChild(li);
  });

  capNhatBoDem();
}

formViec.addEventListener("submit", (event) => {
  event.preventDefault();

  const tenMoi = inputViec.value.trim();
  if (!tenMoi) return;

  danhSachViec.push({
    id: Date.now(),
    ten: tenMoi,
    done: false,
  });

  inputViec.value = "";
  inputViec.focus();
  renderDanhSach();
});

renderDanhSach();
