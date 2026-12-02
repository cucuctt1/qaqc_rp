# BÁO CÁO CÀI ĐẶT & TƯƠNG THÍCH (INSTALLATION & COMPATIBILITY REPORT)

## 1. Đối chiếu hồ sơ lịch sử (OBS-08)
- `docs/sprint6/02-huong-dan-cai-dat.md` và các script `src/scripts/install_database.php`, `create_admin.php`, `check_install.php` khớp với kiến trúc thực tế (42 script SQL, 40 bảng, 184 procedure).
- Ngày 20/11/2026, chạy `src/scripts/check_install.php` trên trang demo cho kết quả: **17 mục OK, 1 cảnh báo về `APP_URL`, 0 lỗi**.
- **Khoảng trống nghiêm trọng (`NC-03`):** Cả `docs/sprint6/05-bien-ban-thu-cai-dat.md` (repo) và `S6-05 Kết quả thử cài đặt trên máy khác.docx` (Drive) đều **để trống 100% ở cả 3 cột Máy 1 / Máy 2 / Máy 3**, mâu thuẫn với `Báo cáo Sprint 6.md` ghi Task 6.4 "Hoàn thành theo xác nhận của PM".

## 2. Khả năng tương thích & Tình trạng kiểm chứng bổ sung
- Lịch sử Sprint 3–5 ghi nhận đã chạy trên Chrome 156/157, Edge 156/157 và khung di động 360 px.
- Tại phiên kiểm chứng bổ sung 2026-12-02: đã xác nhận `182/182` tệp PHP tương thích cú pháp PHP 8.4.0 CLI; **chưa chạy thử cài đặt mới vào MariaDB cổng 3308** do yêu cầu mật khẩu root và nguyên tắc không chạm DB hiện hữu, đồng thời **tạm dừng bước chạy trình duyệt/chụp ảnh** theo chỉ thị chủ dự án.
