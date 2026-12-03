# BÁO CÁO CÀI ĐẶT & TƯƠNG THÍCH (INSTALLATION & COMPATIBILITY REPORT)

## 1. Đối chiếu hồ sơ lịch sử (OBS-08)
- `docs/sprint6/02-huong-dan-cai-dat.md` và các script `src/scripts/install_database.php`, `create_admin.php`, `check_install.php` khớp với kiến trúc thực tế (42 script SQL, 40 bảng, 184 procedure).
- Ngày 20/11/2026, chạy `src/scripts/check_install.php` trên trang demo cho kết quả: **17 mục OK, 1 cảnh báo về `APP_URL`, 0 lỗi**.
- **Khoảng trống nghiêm trọng (`NC-03`):** Cả `docs/sprint6/05-bien-ban-thu-cai-dat.md` (repo) và `S6-05 Kết quả thử cài đặt trên máy khác.docx` (Drive) đều **để trống 100% ở cả 3 cột Máy 1 / Máy 2 / Máy 3**, mâu thuẫn với `Báo cáo Sprint 6.md` ghi Task 6.4 "Hoàn thành theo xác nhận của PM".
- **Cập nhật 03/12/2026 (QA/QC):** Máy 3 (Nguyễn Tuấn Khôi, PC Windows 10 Pro 22H2, XAMPP 8.2.12) chạy đủ B01–B19 trên bản `c54de06`: 18 Đạt, 0 Không đạt, 1 Bỏ qua (B18 tùy chọn); `check_install.php` 18 OK, 2 cảnh báo, 0 lỗi. [Kết quả và bằng chứng](../05_Evidence/supplementary/2026-12-03-s605-may3/RESULTS.md). Bản S6-05 trên Drive của học phần Quản lý dự án vẫn để trống, khớp với báo cáo cuối kỳ của học phần đó; kết quả thử cài mới được ghi ở hồ sơ QA/QC.

## 2. Khả năng tương thích & Tình trạng kiểm chứng bổ sung
- Lịch sử Sprint 3–5 ghi nhận đã chạy trên Chrome 156/157, Edge 156/157 và khung di động 360 px.
- Phiên bàn giao trước đó đã xác nhận `182/182` tệp PHP tương thích cú pháp PHP 8.4.0 CLI.
- Phiên QA trên `test_1` ngày 02/12/2026 đã cài sạch trên Windows 11 Pro, PHP 8.2.12 và MariaDB 10.4.32, bằng instance loopback riêng. Import **42/42** script, xác nhận **40 bảng, 184 procedure** và `check_install.php` báo **15 OK, 3 cảnh báo, 0 lỗi**. Bộ cài cũng từ chối ghi đè database đã có dữ liệu.
- Selenium Chrome headless đạt **4/4** ca smoke trên máy QA, không chụp ảnh. Phạm vi xác minh hiện tại là một máy, một trình duyệt và PHP built-in server. Xem [biên bản bổ sung và kết quả chạy](../05_Evidence/supplementary/2026-12-02-test_1/README.md).
