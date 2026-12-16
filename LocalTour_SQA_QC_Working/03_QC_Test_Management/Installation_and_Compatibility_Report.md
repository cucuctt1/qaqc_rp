# BÁO CÁO CÀI ĐẶT & TƯƠNG THÍCH (INSTALLATION & COMPATIBILITY REPORT)

## Đối chiếu V7 · 17/12/2026 · RC-2 ddfab9f

Dùng phần này để đọc kết quả tại thời điểm nộp. Các mốc kiểm tra và kế hoạch bên dưới giữ phạm vi tại ngày lập. Nhóm chưa đề nghị phát hành.

**Cài đặt.** Máy 2 và Máy 3 đã đủ B01–B19, mỗi máy có 18 bước đạt và 1 bước tùy chọn bỏ qua. QO-06 đạt tối thiểu. Máy 1 còn thiếu biên bản từng bước, tiếp tục theo dõi CAPA-03.  
Nguồn trong gói LocalTour V7, Bảng 5.2, tr. 62 và tr. 68.

**Kiểm thử tích hợp.** Newman đạt 15/15 yêu cầu và 29/29 xác nhận. Selenium trên Edge 159 đạt 21 bước. Các phép thử dùng PHP 8.2.12 và MariaDB 10.4.32 tạm trên máy cục bộ. Không cộng số bước vào số ca UAT.  
Nguồn trong gói LocalTour V7, Bảng 4.16, tr. 59 và Evidence/Run6.

---


## 1. Đối chiếu hồ sơ lịch sử (OBS-08)
- `docs/sprint6/02-huong-dan-cai-dat.md` và các script `src/scripts/install_database.php`, `create_admin.php`, `check_install.php` khớp với kiến trúc thực tế (42 script SQL, 40 bảng, 184 procedure).
- Ngày 20/11/2026, chạy `src/scripts/check_install.php` trên trang demo cho kết quả: **17 mục OK, 1 cảnh báo về `APP_URL`, 0 lỗi**.
- **Phát hiện lịch sử (`NC-03`):** Khi đối chiếu hồ sơ Sprint 6, mẫu S6-05 cũ chưa có kết quả từng máy dù báo cáo Sprint 6 ghi Task 6.4 đã hoàn thành theo xác nhận của PM.
- **Cập nhật 03/12/2026 (QA/QC):** Máy 2 (Nguyễn Minh Thức) và Máy 3 (Nguyễn Tuấn Khôi) đều có đủ B01–B19 trên bản `c54de06`. Mỗi máy có 18 Đạt, 0 Không đạt và 1 Bỏ qua ở bước B18 tùy chọn. Máy 1 có log cài sạch và còn thiếu bảng B01–B19. Bản S6-05 lịch sử trên Drive Quản lý dự án cần được phân biệt với biên bản bổ sung. [Máy 2](../05_Evidence/supplementary/2026-12-03-s605-may2/RESULTS.md) · [Máy 3](../05_Evidence/supplementary/2026-12-03-s605-may3/RESULTS.md)

## 2. Khả năng tương thích & Tình trạng kiểm chứng bổ sung
- Lịch sử Sprint 3–5 ghi nhận đã chạy trên Chrome 156/157, Edge 156/157 và khung di động 360 px.
- Phiên bàn giao trước đó đã xác nhận `182/182` tệp PHP tương thích cú pháp PHP 8.4.0 CLI.
- Phiên QA trên `test_1` ngày 02/12/2026 đã cài sạch trên Windows 11 Pro, PHP 8.2.12 và MariaDB 10.4.32, bằng instance loopback riêng. Import **42/42** script, xác nhận **40 bảng, 184 procedure** và `check_install.php` báo **15 OK, 3 cảnh báo, 0 lỗi**. Bộ cài cũng từ chối ghi đè database đã có dữ liệu.
- Riêng lượt Selenium Chrome headless đạt **4/4** ca smoke trên một máy QA dùng PHP built-in server. Xem [biên bản của lượt này](../05_Evidence/supplementary/2026-12-02-test_1/README.md) và [đối soát các lượt sau](../06_Final_Audit/Evidence_Reconciliation_2026-12-03.md).
