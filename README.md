# Bảo Minh × Challenge to Chance — Tết 2027

Landing page thương mại điện tử cho bộ sưu tập **“Khởi đầu từ CHẤT LƯỢNG”**.
Trang tĩnh, không cần build — mở `index.html` là chạy.

## Điểm nổi bật

- **Nhận diện theo poster quầy cà phê**: nền kem – vàng – đỏ son, tiêu đề “CHẤT LƯỢNG” dạng chữ nổi viền đỏ, cụm sản phẩm bày trên quầy gỗ.
- **Cánh hoa mai rơi** vẽ bằng Canvas (tự giảm số lượng trên mobile, tôn trọng `prefers-reduced-motion`).
- **Hiệu ứng lơ lửng 3D**: parallax chuột cho cụm sản phẩm, tilt 3D cho thẻ sản phẩm, hộp quà CSS 3D kéo xoay được.
- **Bộ lọc đầy đủ**: tìm kiếm có dấu/không dấu, lọc theo dòng, quy cách, loại, nhãn nhanh (bán chạy, mới, thuần chay, ưu đãi), sắp xếp, xoá bộ lọc, trạng thái rỗng.
- **Xem chi tiết**: modal sản phẩm với ảnh bao bì, giá – tiết kiệm, thông số, thành phần, hướng dẫn pha, bảo quản, sản phẩm liên quan, chọn số lượng.
- **Giỏ hàng**: thêm/xoá/tăng giảm số lượng, thanh tiến trình freeship 500.000₫, tính phí ship, lưu `localStorage`, toast thông báo.
- **Hộp quà Tết 2027**: hộp 3D mang logo Bảo Minh, dấu triện Tết, hoa mai; thêm vào giỏ và xem chi tiết.
- **Form báo giá doanh nghiệp** có kiểm tra dữ liệu; menu mobile, drawer, modal đóng bằng ESC/backdrop.
- Responsive theo các mốc 1180 / 1024 / 900 / 860 / 640px.

## Cấu trúc

```
index.html
assets/
  css/styles.css
  js/app.js          # dữ liệu sản phẩm, bộ lọc, modal, giỏ hàng, petals, 3D
  img/               # logo, bao bì sản phẩm, chứng nhận, hoa mai, lì xì
fonts/
  SVN-Gumley.otf                 # “Khởi đầu từ” ở hero
  SVN-Supercell Magic.otf        # “CHẤT LƯỢNG” ở hero
images/              # ảnh gốc do khách hàng cung cấp
```

Ảnh sản phẩm trong `assets/img/quan-gold-*`, `cop28-*`, `legacy-*` dùng cho hero.
Bản `pack-*` đã cắt viền trong suốt để bao bì hiển thị lớn, đồng đều trong thẻ và modal.

## Chạy & kiểm tra

Mở trực tiếp `index.html`, hoặc dùng Live Server / `python -m http.server`.
Font hero dùng file local trong `fonts/`; các tiêu đề còn lại dùng Google Fonts (Playfair Display + Be Vietnam Pro). Nếu offline, trang tự fallback về font hệ thống.

> Đây là bản demo giao diện: thanh toán, gửi form và giỏ hàng chưa kết nối backend.
