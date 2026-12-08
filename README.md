# Hủy cuối ngày KV QLTP

Web app (PWA) báo cáo hủy cuối ngày: Thịt, Cá, Củ quả, trái cây. Chạy hoàn toàn trên trình duyệt, không cần máy chủ.

## Đưa lên GitHub Pages (có link dùng ngay)

1. Vào github.com, bấm **New repository**, đặt tên, ví dụ `huy-cuoi-ngay`, chọn **Public**, bấm **Create repository**.
2. Bấm **uploading an existing file**, kéo thả TOÀN BỘ file và thư mục `icons` trong gói này vào (gồm `index.html`, `manifest.webmanifest`, `sw.js`, `favicon.ico`, `.nojekyll`, thư mục `icons`), rồi bấm **Commit changes**.
3. Vào **Settings > Pages**. Ở mục **Branch** chọn `main` và thư mục `/ (root)`, bấm **Save**.
4. Đợi khoảng 1 đến 2 phút. Link app sẽ là: `https://TEN-GITHUB.github.io/huy-cuoi-ngay/`

## Cài lên điện thoại

- **iPhone (Safari):** mở link > nút Chia sẻ > **Thêm vào Màn hình chính**.
- **Android (Chrome):** mở link > menu ba chấm > **Cài đặt ứng dụng** hoặc **Thêm vào màn hình chính**.

## Lưu ý

- Data lưu ngay trong trình duyệt của từng máy. App cài trên màn hình chính iPhone có bộ nhớ riêng với Safari, nên cần úp file hủy lại một lần trong app đã cài.
- Nút **Chia sẻ** gửi ảnh qua LINE, Zalo cần link `https`, GitHub Pages đã có sẵn.
- Khi sửa `index.html`, đổi `huy-kv-v1` trong `sw.js` thành `huy-kv-v2` (v3, v4…) để điện thoại tải bản mới.
- Icon gốc dạng vector là `icons/icon.svg`.
