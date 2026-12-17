# BÁO CÁO CÀI ĐẶT & TƯƠNG THÍCH (INSTALLATION & COMPATIBILITY REPORT)

> Bản V7 dùng đường dẫn tương đối cho tệp trong gói. Các liên kết GitHub dẫn tới tài liệu lịch sử và cần kết nối mạng.

## 1. Đối chiếu hồ sơ lịch sử (OBS-08)
- `docs/sprint6/02-huong-dan-cai-dat.md` và các script `src/scripts/install_database.php`, `create_admin.php`, `check_install.php` khớp với kiến trúc thực tế (42 script SQL, 40 bảng, 184 procedure).
- Ngày 20/11/2026, chạy `src/scripts/check_install.php` trên trang demo cho kết quả: **17 mục OK, 1 cảnh báo về `APP_URL`, 0 lỗi**.
- **Phát hiện lịch sử (`NC-03`):** Khi đối chiếu hồ sơ Sprint 6, mẫu S6-05 cũ chưa có kết quả từng máy dù báo cáo Sprint 6 ghi Task 6.4 đã hoàn thành theo xác nhận của PM.
- **Kết quả S6-05.** Máy 2 và Máy 3 đã đủ B01–B19, mỗi máy có 18 bước đạt và 1 bước tùy chọn bỏ qua. QO-06 đạt tối thiểu. Máy 1 còn thiếu biên bản từng bước, tiếp tục theo dõi CAPA-03. Tra QO-06 và NC-03.

## 2. Khả năng tương thích & Tình trạng kiểm chứng bổ sung
- Lịch sử Sprint 3–5 ghi nhận đã chạy trên Chrome 156/157, Edge 156/157 và khung di động 360 px.
- Phiên bàn giao trước đó đã xác nhận `182/182` tệp PHP tương thích cú pháp PHP 8.4.0 CLI.
- Phiên QA trên `test_1` ngày 02/12/2026 đã cài sạch trên Windows 11 Pro, PHP 8.2.12 và MariaDB 10.4.32, bằng instance loopback riêng. Import **42/42** script, xác nhận **40 bảng, 184 procedure** và `check_install.php` báo **15 OK, 3 cảnh báo, 0 lỗi**. Bộ cài cũng từ chối ghi đè database đã có dữ liệu.
- Riêng lượt Selenium Chrome headless đạt **4/4** ca smoke trên một máy QA dùng PHP built-in server. Xem [biên bản của lượt này](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-02-test_1/README.md) và [đối soát các lượt sau](../06_Final_Audit/Evidence_Reconciliation_2026-12-03.md). Ngày 17/12, RC-2 dùng Edge 159 với PHP 8.2.12 và MariaDB 10.4.32 tạm. 21 bước đạt trong phạm vi thử. Chưa xác nhận tương thích mọi môi trường.
