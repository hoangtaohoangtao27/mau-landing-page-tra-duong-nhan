/* Mẫu landing page COD — Trà Dưỡng Nhan (bản làm lại v2)
   MỌI SỐ HIỂN THỊ ĐỀU DO SCRIPT TÍNH TỪ CONFIG — % giảm, điểm trung bình,
   tiền tiết kiệm, thanh tồn kho, đồng hồ đếm ngược (1 đồng hồ duy nhất,
   đồng bộ ở mọi chỗ hiển thị — sửa lỗi 2 đồng hồ lệch nhau của bản gốc).
   Thay số trong CONFIG này là đủ, trang tự cập nhật. */
"use strict";

const CONFIG = {
  price: 115000,            // giá bán 1 hộp (đ)
  originalPrice: 175000,    // giá gạch — CHỈ DÙNG 1 GIÁ GẠCH DUY NHẤT, phải có bằng chứng giá gốc
  packs: { 1: 115000, 2: 225000, 3: 330000 }, // giá combo — giữ giá gốc; tiền tiết kiệm hiển thị thật (5k/15k)
  sold: "3,5k",             // SỐ MẪU — thay bằng số bán thật của bạn
  viewers: 34,              // SỐ MẪU — thay bằng số người xem thật (hoặc tắt mục này)
  stockLeft: 29,            // SỐ MẪU — thay bằng tồn kho thật (hoặc tắt mục này)
  stockTotal: 150,
  shipNote: "xem trong cấu hình — điền phí ship thật của bạn, đừng để trống.",
  // Đếm ngược: mặc định hết 23:59:59 tối nay (giờ máy người xem). Muốn hạn thật,
  // đặt ngày giờ kết thúc ưu đãi thật vào đây, ví dụ new Date("2026-12-10T23:59:59").
  offerEndsAt: (() => { const d = new Date(); d.setHours(23, 59, 59, 0); return d; })(),
  // FORM_ENDPOINT: để trống = bản demo, form không gửi đi đâu.
  // Nối form thật bằng 1 trong 3 cách trong README.md, rồi điền endpoint vào đây.
  formEndpoint: "",
  hotline: "0799998458",
  shopAddress: "[Điền địa chỉ thật của bạn]",
  fanpage: "facebook.com/hoangtaochiasekienthuc",
  fanpageUrl: "https://www.facebook.com/hoangtaochiasekienthuc",
  zaloUrl: "https://zalo.me/0799998458"
};

/* DỮ LIỆU MẪU — thay bằng đánh giá thật của bạn trước khi chạy quảng cáo.
   Phân phối sao dưới đây tính ra 4,7/5 (310/66), khớp phép tính trong tổng kết. */
const SAMPLE_REVIEWS = {
  stars: { 5: 56, 4: 4, 3: 3, 2: 2, 1: 1 }, // tổng 66 đánh giá
  list: [
    { name: "Chị Lan", date: "28/11/2026", stars: 5, text: "Trà thơm, dễ uống, vị ngọt nhẹ. Đóng gói cẩn thận." },
    { name: "Anh Minh", date: "25/11/2026", stars: 5, text: "Giao nhanh, kiểm tra hàng thoải mái rồi mới trả tiền." },
    { name: "Chị Hương", date: "22/11/2026", stars: 5, text: "Uống buổi tối thấy dễ chịu, ngủ ngon hơn." },
    { name: "Chị Thảo", date: "18/11/2026", stars: 4, text: "Vị ngọt nhẹ, hợp uống hằng ngày. Sẽ mua lại." },
    { name: "Anh Tuấn", date: "15/11/2026", stars: 5, text: "Mua 3 hộp làm quà, ai cũng khen." }
  ]
};

/* Pop-up mua gần đây — DỮ LIỆU MẪU. Thay bằng đơn thật (hoặc tắt) trước khi chạy ads. */
const SAMPLE_BUYERS = [
  { name: "Đức Lưu", text: "Đã mua 3 sản phẩm", time: "4 phút trước" },
  { name: "Thu Hà", text: "Đã mua 1 sản phẩm", time: "9 phút trước" },
  { name: "Minh Anh", text: "Đã mua 2 sản phẩm", time: "15 phút trước" },
  { name: "Quốc Bảo", text: "Đã mua 1 sản phẩm", time: "22 phút trước" }
];

const fmt = (n) => n.toLocaleString("vi-VN") + "đ";

// Giá + % giảm (tính thật)
const offPct = Math.floor((CONFIG.originalPrice - CONFIG.price) / CONFIG.originalPrice * 100);
document.querySelectorAll("[data-price-now]").forEach((el) => el.textContent = fmt(CONFIG.price));
document.querySelectorAll("[data-price-old]").forEach((el) => el.textContent = fmt(CONFIG.originalPrice));
document.querySelectorAll("[data-price-off]").forEach((el) => el.textContent = "Giảm " + offPct + "%"); // 175k -> 115k = 34%
document.querySelectorAll("[data-sold]").forEach((el) => el.textContent = CONFIG.sold);
document.querySelectorAll("[data-viewers]").forEach((el) => el.textContent = CONFIG.viewers);
document.querySelectorAll("[data-stock-left]").forEach((el) => el.textContent = CONFIG.stockLeft);
document.querySelectorAll("[data-stock-total]").forEach((el) => el.textContent = CONFIG.stockTotal);
document.querySelectorAll("[data-stock-fill]").forEach((el) => {
  el.style.width = (CONFIG.stockLeft / CONFIG.stockTotal * 100) + "%";
});
document.querySelectorAll("[data-ship-note]").forEach((el) => el.textContent = CONFIG.shipNote);
document.querySelectorAll("[data-hotline]").forEach((el) => el.textContent = CONFIG.hotline);
document.querySelectorAll("[data-address]").forEach((el) => el.textContent = CONFIG.shopAddress);
document.querySelectorAll("[data-fanpage]").forEach((el) => el.textContent = CONFIG.fanpage);
document.querySelectorAll("[data-facebook-link]").forEach((el) => el.href = CONFIG.fanpageUrl);
document.querySelectorAll("[data-zalo-link]").forEach((el) => el.href = CONFIG.zaloUrl);

// Slider ảnh sản phẩm — 4 ảnh, tự chạy 5 giây, trượt ngang 0,7 giây như mẫu
const slidesBox = document.querySelector(".slides");
const slides = Array.from(document.querySelectorAll(".slides img"));
const thumbs = Array.from(document.querySelectorAll(".thumbs img"));
const dotsBox = document.getElementById("slideDots");
let currentSlide = 0, slideTimer = null;
slides.forEach((_, i) => {
  const d = document.createElement("button");
  d.setAttribute("aria-label", "Ảnh " + (i + 1));
  if (i === 0) d.classList.add("active");
  d.addEventListener("click", () => showSlide(i));
  dotsBox.appendChild(d);
});
const dots = Array.from(dotsBox.children);
function showSlide(i) {
  currentSlide = (i + slides.length) % slides.length;
  slidesBox.style.transform = "translateX(-" + currentSlide * 100 + "%)";
  thumbs.forEach((t, j) => t.classList.toggle("active", j === currentSlide));
  dots.forEach((d, j) => d.classList.toggle("active", j === currentSlide));
  restartSlideTimer();
}
function restartSlideTimer() {
  clearInterval(slideTimer);
  slideTimer = setInterval(() => showSlide(currentSlide + 1), 5000);
}
document.getElementById("slidePrev").addEventListener("click", () => { clearInterval(slideTimer); showSlide(currentSlide - 1); });
document.getElementById("slideNext").addEventListener("click", () => { clearInterval(slideTimer); showSlide(currentSlide + 1); });
thumbs.forEach((t) => t.addEventListener("click", () => { clearInterval(slideTimer); showSlide(+t.dataset.slide); }));
restartSlideTimer();

// Đếm ngược — 1 đồng hồ duy nhất, cập nhật mọi chỗ cùng lúc
function pad(n) { return String(n).padStart(2, "0"); }
function tickCountdown() {
  const diff = Math.max(0, CONFIG.offerEndsAt - new Date());
  const h = Math.floor(diff / 3600000), m = Math.floor(diff / 60000) % 60, s = Math.floor(diff / 1000) % 60;
  document.querySelectorAll("[data-countdown]").forEach((el) => el.textContent = pad(h) + ":" + pad(m) + ":" + pad(s));
  document.querySelectorAll("[data-cd-h]").forEach((el) => el.textContent = pad(h));
  document.querySelectorAll("[data-cd-m]").forEach((el) => el.textContent = pad(m));
  document.querySelectorAll("[data-cd-s]").forEach((el) => el.textContent = pad(s));
}
tickCountdown();
setInterval(tickCountdown, 1000);

// Điểm trung bình + thanh phân phối sao (tính từ dữ liệu)
const dist = SAMPLE_REVIEWS.stars;
const total = Object.values(dist).reduce((a, b) => a + b, 0);
const sum = Object.entries(dist).reduce((a, [s, c]) => a + (+s) * c, 0);
document.querySelectorAll("[data-rating-avg]").forEach((el) => el.textContent = (sum / total).toFixed(1).replace(".", ","));
document.querySelectorAll("[data-rating-count]").forEach((el) => el.textContent = total);
document.querySelector("[data-rating-bars]").innerHTML = [5, 4, 3, 2, 1].map((s) =>
  "<div class=\"rating-row\"><span>" + s + "★</span><div class=\"bar\"><div class=\"fill\" style=\"width:" +
  (dist[s] / total * 100) + "%\"></div></div><span>" + dist[s] + "</span></div>"
).join("");
document.querySelector("[data-review-list]").innerHTML = SAMPLE_REVIEWS.list.map((r) =>
  "<li><span class=\"stars\">" + "★".repeat(r.stars) + "☆".repeat(5 - r.stars) +
  "</span> <strong>" + r.name + "</strong> <span class=\"r-meta\">" + r.date + "</span><br>" + r.text + "</li>"
).join("");

// Combo: giá + tiền tiết kiệm tính thật (áp cho cả 2 form)
document.querySelectorAll("[data-pack-price]").forEach((el) => {
  el.textContent = fmt(CONFIG.packs[el.dataset.packPrice]);
});
document.querySelectorAll("[data-pack-save]").forEach((el) => {
  const q = +el.dataset.packSave;
  const save = CONFIG.price * q - CONFIG.packs[q];
  el.textContent = save > 0 ? "(Tiết kiệm " + fmt(save) + ")" : "";
});

// 2 form đặt hàng — cùng 1 handler, cập nhật tổng tiền theo số lượng
document.querySelectorAll(".order-form").forEach((form) => {
  const qtyName = form.dataset.form === "1" ? "qty1" : "qty2";
  const totalEl = form.querySelector("[data-order-total]");
  const saveEl = form.querySelector("[data-order-save]");
  function updateTotal() {
    const q = +form[qtyName].value;
    totalEl.textContent = fmt(CONFIG.packs[q]);
    const save = CONFIG.price * q - CONFIG.packs[q];
    saveEl.textContent = save > 0 ? "(Tiết kiệm " + fmt(save) + " so với mua lẻ)" : "";
  }
  form.addEventListener("change", updateTotal);
  updateTotal();
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const note = form.querySelector("[data-form-note]");
    if (!CONFIG.formEndpoint) {
      note.textContent = "Bản demo: form chưa gửi đi đâu. Nối form vào Google Sheets / Formspree / Telegram theo README.md, rồi điền FORM_ENDPOINT trong script.js.";
      return;
    }
    fetch(CONFIG.formEndpoint, { method: "POST", body: new FormData(form) })
      .then(() => { form.innerHTML = "<p><strong>Cảm ơn bạn đã đặt hàng! Shop sẽ gọi xác nhận trong thời gian sớm nhất.</strong></p>"; })
      .catch(() => { note.textContent = "Gửi đơn thất bại, vui lòng thử lại hoặc liên hệ hotline."; });
  });
});

// Pop-up mua gần đây — xoay mẫu mỗi 12 giây, bấm × để tắt hẳn
let toastIdx = 0;
const toast = document.getElementById("buyToast");
function showToast() {
  const b = SAMPLE_BUYERS[toastIdx % SAMPLE_BUYERS.length];
  document.getElementById("toastName").textContent = b.name;
  document.getElementById("toastText").textContent = b.text;
  document.getElementById("toastTime").textContent = b.time;
  toast.hidden = false;
  toastIdx++;
}
setTimeout(showToast, 3000);
const toastTimer = setInterval(showToast, 12000);
document.getElementById("toastClose").addEventListener("click", () => {
  toast.hidden = true;
  clearInterval(toastTimer);
});
