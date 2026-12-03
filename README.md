# Mẫu landing page COD — Trà Dưỡng Nhan

Mẫu trang bán trà thảo mộc theo mô hình COD, mobile-first.
Mở `index.html` bằng trình duyệt là xem được, không cần build,
không phụ thuộc Ladipage.

## Mẫu này có gì

- Slide ảnh đầu trang: 4 ảnh, mũi tên ‹ ›, chấm tròn, thumbnail,
  tự chạy 5 giây, trượt ngang 0,7 giây.
- Khung giá đỏ viền vàng: 115.000đ, gạch 175.000đ, giảm 34% tính thật.
- Hiệu ứng: nhãn "Giảm 34%" nhấp nháy tắt-bật, nút MUA NGAY có vệt sáng
  trắng quét qua, nút nổi Facebook/Zalo có vòng lan tỏa.
- Thanh sticky đỏ + đếm ngược (1 đồng hồ duy nhất, đồng bộ mọi chỗ).
- Công dụng 6 ô, thành phần 7 vị + ảnh, hướng dẫn 3 bước, mô tả dài,
  cam kết 5 mục, đánh giá 4,7/5, 2 form đặt hàng.
- Pop-up người mua góc trái trên, nút liên hệ nổi dạng logo tròn:
  Facebook bên trái, Zalo bên phải.
- Disclaimer: "Sản phẩm không phải là thuốc, không có tác dụng thay thế
  thuốc chữa bệnh."

## Dữ liệu mẫu — thay bằng dữ liệu thật trước khi chạy quảng cáo

"Đã bán 3,5k", "34 người thêm vào giỏ", tồn kho 29/150, danh sách review
và pop-up người mua trong mẫu đều là **số mẫu**. Đếm ngược mặc định hết
23:59:59 tối nay. Thay bằng số thật của bạn trong `script.js` mục CONFIG
trước khi chạy quảng cáo.

## Cấu trúc file

```
remake-v1/
  index.html   — cấu trúc trang
  styles.css   — màu đỏ đậm #8B0F0F/#A31616, nền kem #FFF7E6, CTA cam #FFB347→#FF7A00
  script.js    — CONFIG + tính giá/%/điểm/số tiền tiết kiệm + đếm ngược + xử lý 2 form + pop-up
  README.md    — file này
  LICENSE      — MIT
  assets/
    hero.jpg        — ảnh hero tạo bằng AI (slide 1)
    slide-2.jpg     — hộp quà trà mở nắp, tạo bằng AI (slide 3)
    slide-3.jpg     — ly trà vàng, tạo bằng AI (slide 4)
    slide-4.jpg     — mâm thảo mộc, tạo bằng AI (slide 2)
    thanh-phan.jpg  — ảnh 7 vị thảo mộc tạo bằng AI
    pha-tra.jpg     — ảnh pha trà tạo bằng AI
```

## Tùy chỉnh — chỉ sửa `script.js` mục CONFIG

- `price`, `originalPrice`: giá bán + giá gạch (chỉ 1 giá gạch).
- `packs`: giá combo 1–3 hộp. Tiền tiết kiệm tự tính và hiển thị thật.
- `offerEndsAt`: ngày giờ kết thúc ưu đãi thật.
- `sold`, `viewers`, `stockLeft`, `stockTotal`: số thật của bạn.
- `hotline`, `shopAddress`, `fanpage`, `fanpageUrl`, `zaloUrl`: điền thông tin thật.
  Mẫu đang điền sẵn liên hệ mẫu — thay bằng liên hệ của bạn.
- `SAMPLE_REVIEWS`, `SAMPLE_BUYERS`: thay bằng đánh giá / đơn thật.
  Điểm trung bình tự tính lại.
- Ảnh sản phẩm: thay file trong `assets/` bằng ảnh thật của bạn
  (giữ nguyên tên file là xong).

## Nối form đặt hàng (bắt buộc trước khi chạy thật)

Mặc định form ở chế độ demo, không gửi đi đâu. Chọn 1 cách, rồi điền
`formEndpoint` trong `script.js`:

1. **Google Sheets (miễn phí):** tạo Google Form / Apps Script Web App nhận POST,
   dán URL vào `formEndpoint`.
2. **Formspree:** tạo form, dán endpoint `https://formspree.io/f/xxxx` vào `formEndpoint`.
3. **Telegram:** dùng Bot API gửi tin nhắn về nhóm/Shop khi có đơn.

Không hard-code số điện thoại hay token vào file chia sẻ công khai.

## Giấy phép

Giấy phép MIT (xem `LICENSE`): miễn phí dùng, kể cả thương mại.
Không bán lại nguyên bản mẫu này.

## Phiên bản

- v3.1 — 2026-12-03: vòng lan tỏa quanh nút nổi Facebook/Zalo + slider
  trượt ngang 0,7 giây, chu kỳ 5 giây.
- v3.0 — 2026-12-03: slide 4 ảnh, khung giá đỏ viền vàng + nhấp nháy,
  pop-up người mua góc trái trên, nút Zalo + Facebook.
- v2.0 — 2026-12-02: giao diện bám mẫu gốc + ảnh AI + đầy đủ tính năng
  (đếm ngược đồng bộ, tồn kho, pop-up, 2 form, nút nổi).
- v1.0 — 2026-12-02: bản làm lại đơn giản (đã thay bằng v2).
