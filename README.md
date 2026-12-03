# Mẫu landing page COD — Trà Dưỡng Nhan (bản làm lại v2)

Mẫu trang bán trà thảo mộc theo mô hình COD, làm lại từ đánh giá
LDP112314 (tổng kết trong `../tong-ket-LDP112314.md`).
Điểm trung bình bản gốc: 4,33/10 (4 chat box) — kết luận: KHÔNG chạy TikTok Ads
như bản gốc.

## v3 có gì khác v2 (2026-12-03)

- Slide ảnh đầu trang: 4 ảnh (hero + 3 ảnh AI mới), mũi tên ‹ ›, chấm tròn,
  thumbnail, tự chạy 4 giây. 2 ảnh dưới giữ nguyên (thanh-phan, pha-tra).
- Khung giá: nền đỏ viền vàng kiểu mẫu, giữ sạch số v2 (115k / gạch 175k /
  giảm 34% tính thật — không lấy lại chữ "giảm 53%" sai của mẫu).
- Hiệu ứng nhấp nháy: nhãn "Giảm 34%" nhấp nháy tắt-bật rõ (hiện 0,55 giây,
  ẩn 0,45 giây, lặp mỗi giây); nút MUA NGAY có vệt sáng trắng quét qua.
- Nền khung giá: đỏ đậm + họa tiết góc vàng vẽ lại bằng SVG (4 góc, mỗi góc
  3 đường góc vuông vàng lồng nhau) + hộp viền vàng mỏng bên trong.
- Nhãn "Giảm 34%" canh giữa theo chiều dọc với giá 115.000đ.
- Pop-up người mua: chuyển lên góc trái phía trên (dưới thanh sticky).
- Nút liên hệ nổi dạng logo tròn: Facebook (chữ "f" trắng) bên trái,
  Zalo (chữ "Z" trắng) bên phải (như mẫu).
  Liên hệ thật của chủ mẫu: Zalo 0799998458, Facebook
  facebook.com/hoangtaochiasekienthuc — người tải mẫu về dùng thì thay
  bằng liên hệ của mình trong `script.js` mục CONFIG.

## v2 có gì khác v1

v1 sửa P0 nhưng giao diện quá đơn giản. v2 làm lại giao diện bám sát mẫu gốc
(cùng bảng màu, cùng thứ tự section, cùng tính năng) nhưng viết lại từ đầu,
ảnh sản phẩm tạo bằng AI, không dùng lại ảnh mẫu:

- Thanh sticky đỏ + đếm ngược + nút MUA NGAY.
- Hero: ảnh AI (hộp trà đỏ + ly trà), tiêu đề, giá, "Đã bán 3,5k",
  "34 người thêm vào giỏ", thanh tồn kho 29/150, nút MUA NGAY.
- Đếm ngược: **1 đồng hồ duy nhất, đồng bộ mọi chỗ** (sửa lỗi bản gốc có 2
  đồng hồ lệch nhau), đếm tới 23:59:59 tối nay theo mặc định.
- Công dụng 6 ô, chứng nhận, thành phần 7 vị + ảnh, hướng dẫn 3 bước,
  mô tả dài, cam kết 5 mục, đánh giá có thanh phân phối sao + danh sách
  review hiển thị được, **2 form đặt hàng** như mẫu gốc.
- Pop-up "mua gần đây" góc dưới trái, nút nổi Messenger + Gọi ngay góc
  dưới phải.

## Vẫn giữ các sửa P0 (không đánh đổi)

| Lỗi bản gốc | Bản v2 |
|---|---|
| Giá gạch lệch 175k vs 215k, chữ "giảm 53%" sai cả hai (thật 34,29% / 46,51%) | Chỉ 1 giá gạch 175.000đ, % giảm do script tính thật: 34% |
| Review chỉ hiện spinner, điểm 4,6 lệch phép tính 4,70 | Điểm do script tính từ phân phối sao (4,7/5); danh sách là dữ liệu MẪU, phải thay bằng review thật |
| Claim chữa bệnh: giảm mỡ, lợi tiểu, điều hòa kinh nguyệt, chống viêm, bệnh mãn tính… | Chỉ giữ claim nhẹ (hỗ trợ thư giãn / thanh nhiệt / giấc ngủ / làm đẹp da) + disclaimer "Sản phẩm không phải là thuốc…" |
| Footer hotline lệch/che số, địa chỉ dạng mẫu | Hotline + địa chỉ để dạng placeholder `[Điền … thật của bạn]` |
| Mục "ĐƯỢC CẤP GIẤY CHỨNG NHẬN" nhưng không thấy giấy | Giữ khung mục nhưng ghi rõ: có giấy thì thêm ảnh + số hồ sơ, không có thì xóa mục |

## Dữ liệu mẫu — BẮT BUỘC thay bằng dữ liệu thật trước khi chạy quảng cáo

Trong `script.js` mục CONFIG và SAMPLE_*: "Đã bán 3,5k", "34 người",
tồn kho 29/150, danh sách review, pop-up mua gần đây đều là **số mẫu**.
Đếm ngược mặc định hết 23:59:59 tối nay — muốn hạn thật thì đặt ngày giờ
kết thúc ưu đãi thật vào `offerEndsAt`. Đừng chạy ads với số mẫu.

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

Không cần build, không phụ thuộc Ladipage. Mở `index.html` bằng trình duyệt là xem được.
Mobile-first: traffic TikTok chủ yếu là mobile.

## Tùy chỉnh — chỉ sửa `script.js` mục CONFIG

- `price`, `originalPrice`: giá bán + giá gạch (chỉ 1 giá gạch, phải có bằng chứng giá gốc).
- `packs`: giá combo 1–3 hộp. Tiền tiết kiệm tự tính và hiển thị thật.
  Gợi ý P1 (không bắt buộc): tăng ưu đãi combo lên tiết kiệm ≥10–15% để kéo giỏ hàng.
- `offerEndsAt`: ngày giờ kết thúc ưu đãi thật.
- `sold`, `viewers`, `stockLeft`, `stockTotal`: số thật của bạn.
- `hotline`, `shopAddress`, `fanpage`, `fanpageUrl`, `zaloUrl`: điền thông tin thật, xóa placeholder.
  (Bản v3 đang điền sẵn Zalo 0799998458 + Facebook hoangtaochiasekienthuc của chủ mẫu.)
- `SAMPLE_REVIEWS`, `SAMPLE_BUYERS`: thay bằng đánh giá / đơn thật. Điểm trung bình tự tính lại.
- Ảnh sản phẩm: thay file trong `assets/` bằng ảnh thật của bạn (giữ nguyên tên file là xong).

## Nối form đặt hàng (bắt buộc trước khi chạy thật)

Mặc định form ở chế độ demo, không gửi đi đâu. Chọn 1 cách, rồi điền
`formEndpoint` trong `script.js`:

1. **Google Sheets (miễn phí):** tạo Google Form / Apps Script Web App nhận POST,
   dán URL vào `formEndpoint`.
2. **Formspree:** tạo form, dán endpoint `https://formspree.io/f/xxxx` vào `formEndpoint`.
3. **Telegram:** dùng Bot API gửi tin nhắn về nhóm/Shop khi có đơn.

Không hard-code số điện thoại hay token vào file chia sẻ công khai.

## Chia sẻ

- Giấy phép MIT (xem `LICENSE`): miễn phí dùng, kể cả thương mại.
  Không bán lại nguyên bản mẫu này, không gỡ dòng ghi chú dữ liệu mẫu
  khi chưa thay bằng dữ liệu thật.
- Kênh chia sẻ đề xuất: repo GitHub công khai (mã nguồn + release .zip)
  + 1 trang trên sharetaikhoan.com có demo trực tiếp + nút tải.
- Không chia sẻ file `.zip` làm link duy nhất để người khác đánh giá ảnh:
  up từng file PNG riêng lẻ hoặc share thư mục chứa các file PNG riêng lẻ.

## Phiên bản

- v3.1 — 2026-12-03: thêm vòng lan tỏa quanh nút nổi Facebook/Zalo + slider
  trượt ngang 0,7 giây, chu kỳ 5 giây (đối chiếu trực tiếp với mẫu live).
- v3.0 — 2026-12-03: slide 4 ảnh, khung giá đỏ viền vàng + nhấp nháy,
  pop-up người mua góc trái trên, nút Zalo + Facebook thật.
- v2.0 — 2026-12-02: giao diện bám mẫu gốc + ảnh AI + giữ lại đầy đủ tính năng
  (đếm ngược đồng bộ, tồn kho, pop-up, 2 form, nút nổi), vẫn giữ sửa P0.
- v1.0 — 2026-12-02: bản làm lại theo P0, giao diện đơn giản (đã thay bằng v2).
  Còn mở: kiểm chứng mobile thật, tốc độ tải, giấy chứng nhận cụ thể,
  dữ liệu bán / review thật.
