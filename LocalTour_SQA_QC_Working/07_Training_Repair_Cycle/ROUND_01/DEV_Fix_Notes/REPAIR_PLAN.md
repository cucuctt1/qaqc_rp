# KẾ HOẠCH SỬA LỖI PHÁT TRIỂN (REPAIR PLAN) — DEVELOPER REPAIR RUN 1

| Thuộc tính | Giá trị |
|---|---|
| **Lượt sửa lỗi (Developer Run)** | `Developer Repair Run 1` (tối đa `3` lượt được phép) |
| **Vòng QA tham chiếu** | `ROUND_01` (`LocalTour_SQA_QC_Working/07_Training_Repair_Cycle/ROUND_01/QA_Feedback/QA_FEEDBACK.md`) |
| **Kho mã nguồn sửa lỗi** | `localtour_project_recovery` (clone độc lập từ `localtour_project_legacy` @ `b6e648c`, đã gỡ remote `origin`) |
| **Baseline commit** | `b6e648c2364455c2515c4c5ee6498f82f8b35ea2` (tag `recovery-baseline`) |
| **Ngày lập kế hoạch** | `2026-12-02` |
| **Bộ phận thực hiện** | Software Development Department — LocalTour Maintenance & Repair Team |

---

## 1. Chiến lược ưu tiên sửa lỗi

Kế hoạch sửa lỗi tuân thủ thứ tự ưu tiên từ rủi ro nghiệp vụ và hiệu năng cao nhất xuống các lỗi biên và bảo trì mã nguồn:

1. **Nhóm P1 / High (Ưu tiên 1 — Bắt buộc xử lý trong Run 1):** 5 lỗi ảnh hưởng trực tiếp đến tính chính xác tài chính, sức chứa đặt chỗ, tính năng cốt lõi Must và suy giảm hiệu năng NFR-03 (`TRN-DEF-001`, `TRN-DEF-002`, `TRN-DEF-003`, `TRN-DEF-004`, `TRN-DEF-011`).
2. **Nhóm P2 / Medium (Ưu tiên 2 — Xử lý ngay sau khi hoàn tất P1):** 5 lỗi biên nhập liệu, lọc dữ liệu và hiển thị báo cáo quản trị (`TRN-DEF-005`, `TRN-DEF-006`, `TRN-DEF-007`, `TRN-DEF-008`, `TRN-DEF-009`).
3. **Nhóm P3 / Low (Ưu tiên 3 — Xử lý gọn trong Run 1 do phạm vi khu trú rõ ràng):** 2 lỗi biên API tương tác xã hội và dọn sạch mã chết/code smell bảo trì (`TRN-DEF-010`, `TRN-DEF-012`).

## 2. Phân loại hành động cho toàn bộ 12 lỗi QA Vòng 1

| Thứ tự | Defect ID | Severity | Priority | Module | Phân loại hành động | Phụ thuộc kỹ thuật / Ghi chú |
|---:|---|---|---|---|---|---|
| 1 | `TRN-DEF-001` | High | P1 | Booking & Pricing | **Planned for current run** | Không có phụ thuộc ngoài; sửa đồng bộ PHP (`BookingController`) và JS (`booking.js`). |
| 2 | `TRN-DEF-002` | High | P1 | Schedule Availability & Booking | **Planned for current run** | Liên quan cùng tệp `ScheduleController.php` với `TRN-DEF-011` và `BookingController.php`/`booking.js` với `TRN-DEF-001`. |
| 3 | `TRN-DEF-003` | High | P1 | Tour Comparison | **Planned for current run** | Liên quan cùng tệp `CompareController.php` với `TRN-DEF-011`; sửa đồng bộ API và `compare.js`. |
| 4 | `TRN-DEF-004` | High | P1 | Admin Change/Cancel Requests | **Planned for current run** | Độc lập tại `AdminChangeRequestController.php`. |
| 5 | `TRN-DEF-011` | High | P1 | Performance / API Controllers | **Planned for current run** | Ảnh hưởng 6 controller công khai (`TourListController`, `TourDetailController`, `TourCommentController`, `TourSocialController`, `CompareController`, `ScheduleController`); đo đối chứng bằng JMeter trước và sau sửa. |
| 6 | `TRN-DEF-005` | Medium | P2 | Admin Statistics & Reporting | **Planned for current run** | Độc lập tại `AdminDashboardController.php`. |
| 7 | `TRN-DEF-006` | Medium | P2 | Admin Operating Settings | **Planned for current run** | Độc lập tại `AdminSettingController.php`. |
| 8 | `TRN-DEF-007` | Medium | P2 | Tour Discovery & Filtering | **Planned for current run** | Cùng tệp `TourListController.php` với `TRN-DEF-011`; sửa đồng bộ API và `tour-list.js`. |
| 9 | `TRN-DEF-008` | Medium | P2 | Customer Reviews | **Planned for current run** | Độc lập tại `ReviewController.php`. |
| 10 | `TRN-DEF-009` | Medium | P2 | Tour Comments | **Planned for current run** | Cùng tệp `TourCommentController.php` với `TRN-DEF-011`; sửa đồng bộ API và `tour-comments.js`. Lưu ý đối chiếu hằng `TourCommentModel::CONTENT_MAX_LENGTH = 1000`. |
| 11 | `TRN-DEF-010` | Low | P3 | Tour Social Interactions | **Planned for current run** | Cùng tệp `TourSocialController.php` với `TRN-DEF-011`; sửa đồng bộ API và `tour-social.js`. |
| 12 | `TRN-DEF-012` | Low | P3 | Maintainability (NFR-08) | **Planned for current run** | Dọn mã chết, hàm trùng lặp, `catch` rỗng và biểu thức thừa trên 9 controller PHP + `app.js`. Lưu ý SonarQube server vẫn đang tắt ở môi trường hiện tại (cần QA/user cho phép bật khi xác minh Quality Gate). |

## 3. Lỗi trì hoãn (Deferred) / Bị chặn (Blocked)

- **Không có lỗi chức năng nào bị trì hoãn** sang Run 2; cả 12 lỗi đều có nguyên nhân gốc rõ ràng, phạm vi sửa khu trú và không yêu cầu thay đổi lược đồ CSDL (zero schema migration).
- **Giới hạn môi trường còn tồn tại (kế thừa từ QA Vòng 1):**
  - Máy chủ SonarQube (`D:\sonarqube-26.11.0.134175`) chưa bật trên cổng `9000` và `sonar-scanner` chưa cài trong `PATH` — phần xác minh Quality Gate chính thức của `TRN-DEF-012` vẫn ở trạng thái bị chặn môi trường, được bổ trợ bằng `php -l` và rà soát đối chiếu mã nguồn tĩnh.
  - Các tích hợp ngoài (VNPay sandbox, VietQR ngân hàng thật, SMTP, Google OAuth, reCAPTCHA) giữ nguyên trạng thái tắt có chủ đích trong môi trường huấn luyện cách ly.
