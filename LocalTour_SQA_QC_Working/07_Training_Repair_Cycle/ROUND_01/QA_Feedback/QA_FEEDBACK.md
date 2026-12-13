# BÁO CÁO PHẢN HỒI QA/QC VÒNG 1 — LOCALTOUR LEGACY V1.0 (DEVELOPER HANDOFF)

> **Lưu ý minh bạch:** Đây là hồ sơ đánh giá độc lập thuộc bài tập huấn luyện QA/QC trên phiên bản có chủ đích chứa lỗi (`localtour_project_legacy`). Không giả mạo chữ ký hay phê duyệt nghiệm thu chính thức của PCG.

| Thuộc tính | Giá trị |
|---|---|
| **Vòng kiểm thử** | `ROUND_01` — Đánh giá độc lập bản Legacy ban đầu |
| **Phiên bản mục tiêu** | `localtour_project_legacy` @ `b6e648c` (`b6e648c2364455c2515c4c5ee6498f82f8b35ea2`) |
| **Bản tham chiếu chuẩn** | `LocalTour_Project` @ `c3859d5` (snapshot theo dõi tại `c2156e9`) |
| **Môi trường kiểm thử** | `ENV-TRAIN-R1-LOCAL` — Windows 11 Pro, PHP 8.4.0 (`127.0.0.1:8088` & `:8089`), MariaDB 10.4.32 (`127.0.0.1:3309`, CSDL cách ly `db_localtour_legacy_r1`), Chrome Headless (Selenium 4.51.0), Postman CLI 1.96.0, Apache JMeter 5.6.3 |
| **Ngày thực hiện** | `2026-12-02` |
| **Vai trò lập báo cáo** | Independent Senior QA/QC Engineer — LocalTour QA/QC Department Agent |
| **Kết luận Vòng 1** | **CHƯA ĐỦ ĐIỀU KIỆN NGHIỆM THU** — Chuyển bộ phận Phát triển thực hiện **Developer Repair Run 1** (tối đa 3 lượt sửa) |

---

## 1. Tóm tắt điều hành (Executive Summary)

Bộ phận QA/QC đã thực hiện kiểm thử độc lập toàn diện trên bản dựng `localtour_project_legacy` (`b6e648c`) trong môi trường cách ly hoàn toàn, đối chiếu hành vi thực tế với yêu cầu được duyệt (SRS v1.2, `US-01`–`US-39`, `FR-01`–`FR-36`, `NFR-01`–`NFR-10`, `TC-01`–`TC-49`, `UAT-01`–`UAT-64`) và bản tham chiếu `LocalTour_Project` (`127.0.0.1:8090`).

Kết quả phát hiện và xác nhận **12 lỗi thuộc bản Legacy (`TRN-DEF-001` đến `TRN-DEF-012`)**, bao gồm **0 Critical, 5 High, 5 Medium, 2 Low**. Bản dựng hiện **không đạt** điều kiện kết thúc kiểm thử nội bộ cũng như tiêu chí UAT Sprint 6 (`0` lỗi Critical/High đang mở, `61/61` ca Must đạt).

## 2. Thống kê lỗi theo Mức độ nghiêm trọng (Severity) & Ưu tiên (Priority)

| Severity | Priority P1 | Priority P2 | Priority P3 | Tổng | Trạng thái |
|---|---:|---:|---:|---:|---|
| **Critical** | 0 | 0 | 0 | **0** | — |
| **High** | 5 | 0 | 0 | **5** | Open (`TRN-DEF-001`, `002`, `003`, `004`, `011`) |
| **Medium** | 0 | 5 | 0 | **5** | Open (`TRN-DEF-005`, `006`, `007`, `008`, `009`) |
| **Low** | 0 | 0 | 2 | **2** | Open (`TRN-DEF-010`, `012`) |
| **Tổng cộng** | **5** | **5** | **2** | **12** | **12 Open / 0 Verified** |

## 3. Các lỗi chức năng và hiệu năng trọng yếu cần ưu tiên sửa ngay (P1 / High)

1. **`TRN-DEF-001` (High / P1 — Booking & Pricing, FR-04 / TC-05 / UAT-09):** Phụ thu/tùy chọn tính theo khách (vd. *Thêm phần chè cuối tour* 35.000đ/người) bị tính thành `quantity = 1` thay vì nhân theo số khách trên `booking.js` và kiểm tra phân biệt hoa thường ở `BookingController.php`. Gây thất thoát doanh thu trực tiếp.
2. **`TRN-DEF-002` (High / P1 — Capacity & Availability, FR-05 / TC-08 / UAT-17):** Lỗi lệch biên 1 đơn vị (`off-by-one`) ở `/api/schedules/<built-in function id>/availability` (`enough = false` khi `people == remaining`), nút `+` trên `tour-detail.js`/`booking.js` khóa sớm 1 chỗ, và `BookingController.php` từ chối đơn đúng `PASSENGERS_MAX` (20 khách). Khách không thể đặt chỗ cuối cùng của lịch.
3. **`TRN-DEF-003` (High / P1 — Tour Comparison, FR-15 / TC-04 / UAT-05):** Tính năng so sánh tour bị chặn ở tối đa 2 tour thay vì 3 tour trên cả `CompareController.php` (API trả 422 với 3 tour) và `compare.js` (UI chặn từ tour thứ 3).
4. **`TRN-DEF-004` (High / P1 — Refund Approval, FR-11 / TC-14 / UAT-28):** Quản trị viên bị chặn khi duyệt hoàn tiền 100% (`refund == paid_now_vnd`) do điều kiện `(int) $digits >= $paid` tại `AdminChangeRequestController.php:120`.
5. **`TRN-DEF-011` (High / P1 — Performance NFR-03 / TC-42):** JMeter (10 VU, 5 loops, 150 samples) ghi nhận độ trễ trung bình của Legacy chậm hơn **12,0×** so với bản tham chiếu (**275 ms avg / 621 ms max** vs **23 ms avg / 73 ms max**; riêng `/api/categories` chậm 15,6×, `/api/destinations` chậm 14,9×, `/api/tours` chậm 8,2×) do truy vấn N+1 và gọi CSDL dư thừa trong 6 controller.

## 4. Các lỗi Medium & Low cần xử lý trong kế hoạch sửa lỗi

- **`TRN-DEF-005` (Medium / P2 — FR-20 / TC-20 / UAT-37):** Nhãn tháng trên `/admin?period=month` hiển thị sai thành `Tháng -0/2026`, `Tháng -1/2026` do `substr($key, 4, 2)` thay vì `substr($key, 5, 2)`.
- **`TRN-DEF-006` (Medium / P2 — FR-29 / TC-29):** Thông số `commission_percent` từ chối giá trị biên hợp lệ `100` (`< 100` thay vì `<= 100`).
- **`TRN-DEF-007` (Medium / P2 — FR-01, FR-06 / TC-03, TC-30):** Từ khóa đúng 100 ký tự bị trả 400; lọc giá `price_min == price_max` bị trả 422 và bị xóa trên UI; badge bộ lọc nâng cao không đếm `hotel_pickup=1`; định dạng ngày bị đảo thành `MM/DD/YYYY` (`12/25/2026`).
- **`TRN-DEF-008` (Medium / P2 — FR-16, FR-35 / TC-36, TC-37):** Gửi đánh giá đúng độ dài tối thiểu (10 ký tự) bị từ chối.
- **`TRN-DEF-009` (Medium / P2 — FR-34 / TC-34):** Bình luận đúng 500 ký tự bị trả 422; `has_more` sai khi chia hết `PAGE_SIZE`; badge tổng bình luận bị ẩn khi có đúng 1 bình luận.
- **`TRN-DEF-010` (Low / P3 — FR-31 / TC-31):** `/api/social/tours` từ chối đúng `MAX_IDS = 60` ID; `tour-social.js` hiển thị `· 0` khi lượt thích bằng 0.
- **`TRN-DEF-012` (Low / P3 — NFR-08 / Static Inspection):** Mã chết, hàm private trùng lặp, khối `catch` rỗng, điều kiện lặp và độ phức tạp cao trên 9 controller PHP và `app.js`.

## 5. Rào cản và giới hạn hiện tại (Blockers & Limitations)

1. **SonarQube (`RUN-R1-SQ-01` — Blocked):** Máy chủ SonarQube (`D:\sonarqube-26.11.0.134175`) đang tắt trên cổng `9000` và `sonar-scanner` chưa có trong `PATH`; chưa chạy Quality Gate chính thức (đã tách bạch hoàn toàn với `php -l` và rà soát mã nguồn tĩnh thủ công).
2. **Microsoft Edge WebDriver:** Phiên headless Edge lỗi `SessionNotCreatedError` trên môi trường hiện tại; đã thực thi đầy đủ trên Chrome desktop và Chrome 360px mobile.
3. **Dịch vụ bên ngoài:** VNPay sandbox, đối chiếu ngân hàng VietQR thật, SMTP, Google OAuth và reCAPTCHA được tắt có chủ đích trong môi trường cách ly.
4. **UAT chính thức của PCG:** Chưa thực hiện trên bản huấn luyện này.

## 6. Yêu cầu đối với Bộ phận Phát triển (Developer Repair Run 1)

- Tạo workspace sửa lỗi độc lập `localtour_project_recovery` (không sửa `localtour_project_legacy` và `LocalTour_Project`).
- Xử lý theo thứ tự ưu tiên tại `DEFECT_PRIORITY_REPORT.md` (ưu tiên toàn bộ 5 lỗi High/P1 trước, sau đó 5 lỗi Medium/P2 và 2 lỗi Low/P3).
- Nộp đúng mã commit đã sửa, danh sách tệp thay đổi, ghi chú sửa lỗi từng mã `TRN-DEF-xxx` và kết quả kiểm thử đơn vị/hồi quy phía dev để QA thực hiện **Round 2 Independent Verification**.

## 7. Liên kết tài liệu hỗ trợ Vòng 1

- Dữ liệu máy đọc cho Developer Agent: [`QA_FEEDBACK.json`](QA_FEEDBACK.json)
- Sổ đăng ký lỗi & chỉ số (Excel 8 sheet): [`DEFECT_REGISTER.xlsx`](DEFECT_REGISTER.xlsx)
- Ma trận truy vết yêu cầu (Excel): [`REQUIREMENTS_TRACEABILITY_MATRIX.xlsx`](REQUIREMENTS_TRACEABILITY_MATRIX.xlsx)
- Báo cáo lỗi chi tiết từng mã (`TRN-DEF-001`–`012`): [`BUG_REPORTS/`](BUG_REPORTS/)
- Báo cáo thực thi tổng hợp: [`TEST_EXECUTION_REPORT.md`](TEST_EXECUTION_REPORT.md)
- Báo cáo từng công cụ: [`POSTMAN_TEST_REPORT.md`](POSTMAN_TEST_REPORT.md) · [`SELENIUM_TEST_REPORT.md`](SELENIUM_TEST_REPORT.md) · [`JMETER_PERFORMANCE_REPORT.md`](JMETER_PERFORMANCE_REPORT.md) · [`SONARQUBE_ANALYSIS_REPORT.md`](SONARQUBE_ANALYSIS_REPORT.md)
- Thứ tự ưu tiên sửa lỗi: [`DEFECT_PRIORITY_REPORT.md`](DEFECT_PRIORITY_REPORT.md)
- Báo cáo Retest & Hồi quy: [`RETEST_REGRESSION_REPORT.md`](RETEST_REGRESSION_REPORT.md)
- Đánh giá hoàn thành 32 tiêu chí: [`TEST_COMPLETION_REPORT.md`](TEST_COMPLETION_REPORT.md)
- Chỉ mục bằng chứng & SHA-256: [`EVIDENCE_INDEX.csv`](EVIDENCE_INDEX.csv)
