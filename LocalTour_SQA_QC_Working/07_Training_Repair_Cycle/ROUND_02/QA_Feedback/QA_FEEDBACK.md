# BÁO CÁO PHẢN HỒI QA/QC ĐỘC LẬP — ROUND 2 (XÁC MINH SAU DEVELOPER REPAIR RUN 1)

- **Dự án:** LocalTour — Bài tập kiểm thử QA/QC có kiểm soát (`ROUND_02`)
- **Ngày thực hiện:** 2026-12-03
- **Kho mã nguồn kiểm thử:** `localtour_project_recovery` @ commit `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (tag `recovery-run-01`)
- **Chuẩn đối chiếu hành vi:** `LocalTour_Project` (commit `c2156e9` / snapshot `c3859d5`) và baseline `localtour_project_legacy` (`b6e648c`)
- **Môi trường kiểm thử độc lập:** `ENV-TRAIN-R2-LOCAL` (Windows 11 Pro, PHP 8.4.0, MariaDB 10.4.32 cô lập trên cổng `3309`, Recovery `:8088` & `:8089`, Reference `:8090`)
- **Vòng sửa lỗi đã hoàn tất:** `1 / 3` (tối đa 3 lượt sửa)

---

## 1. Tóm tắt điều hành (Executive Summary)

Bộ phận QA/QC đã tiến hành kiểm thử lại (retest) và kiểm thử hồi quy (regression) độc lập trên đúng commit `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (`recovery-run-01`) do bộ phận phát triển bàn giao sau Developer Repair Run 1:

- **12/12 lỗi Round 1 (`TRN-DEF-001` .. `TRN-DEF-012`) đã được xác minh khắc phục (`Verified`)**, trong đó:
  - **11/12 lỗi chức năng và hiệu năng (`TRN-DEF-001`..`011`)** đạt `Verified` hoàn toàn qua kiểm thử thực thi (Postman CLI, Node HTTP/DB E2E & Boundary, Selenium Chrome Headless, Apache JMeter 5.6.3).
  - **1/12 lỗi chất lượng mã tĩnh (`TRN-DEF-012`)** đạt `Verified (Static/Parity; SonarQube Blocked)`: kiểm tra tĩnh xác nhận 10/10 tệp đã gỡ bỏ toàn bộ 127 dòng mã chết/trùng lặp/empty catch và khớp 100% với bản chuẩn `LocalTour_Project`, cùng `php -l` đạt `182/182` (0 lỗi). Cổng SonarQube Quality Gate cục bộ vẫn ở trạng thái `Blocked/Not Run` do dịch vụ SonarQube trên cổng `9000` đang tắt và chưa có `sonar-scanner` trong PATH.
- **0 lỗi mở lại (`Reopened`)**, **0 lỗi hồi quy mới (`New Regressions`)**, **0 lỗi Critical / High / Medium / Low còn mở**.
- **Đề xuất của QA/QC:** **Đề xuất dừng sớm vòng sửa lỗi đào tạo (không cần Developer Repair Run 2 hoặc 3)**. Chấp nhận có điều kiện về môi trường (ghi nhận rõ các giới hạn môi trường cục bộ và phạm vi chưa chạy UAT chính thức với PCG).

---

## 2. Bảng tổng hợp xác minh 12 lỗi (`TRN-DEF-001` – `TRN-DEF-012`)

| Defect ID | Severity / Priority | Commit Dev | Kết luận QA Round 2 | Bằng chứng độc lập Round 2 |
| --- | --- | --- | --- | --- |
| `TRN-DEF-001` | High / P1 | `e9be321` | `Verified` | round2_http_db_qa.log (TC-05 PASS); round2_selenium_retests.log (SEL-DEF-001 PASS: 1.370.000đ = 2x); R2_TRN-DEF-001_booking_per_person_addon.png |
| `TRN-DEF-002` | High / P1 | `5c05489` | `Verified` | round2_http_db_qa.log (TC-08 PASS: exact capacity=201, over=409, last-seat race=[409,201]); regression_recovery.junit.xml (29/29 PASS) |
| `TRN-DEF-003` | High / P1 | `539dfdb` | `Verified` | regression_recovery.junit.xml (29/29 PASS); round2_selenium_retests.log (SEL-DEF-003 PASS: 3/3); R2_TRN-DEF-003_compare_3_of_3.png |
| `TRN-DEF-004` | High / P1 | `0861105` | `Verified` | round2_boundary_retests.log (ok 1 PASS: exact 100% paid 1.440.000đ -> 303 approved; +1đ -> 422); round2_http_db_qa.log (TC-14 PASS) |
| `TRN-DEF-005` | Medium / P2 | `bf542ca` | `Verified` | round2_http_db_qa.log (TC-17/18/19/20 PASS); round2_selenium_retests.log (SEL-DEF-005 PASS); R2_TRN-DEF-005_admin_stats_month_label.png |
| `TRN-DEF-006` | Medium / P2 | `3a79a73` | `Verified` | round2_http_db_qa.log (TC-29 PASS); round2_boundary_retests.log (ok 2 PASS: 100 -> 303 saved, 100.01 -> 422) |
| `TRN-DEF-007` | Medium / P2 | `47b6a6a` | `Verified` | regression_recovery.junit.xml (29/29 PASS); round2_http_db_qa.log (TC-30 PASS); round2_selenium_retests.log (SEL-DEF-007 PASS: 25/12/2026 & badge=1); R2_TRN-DEF-007_tour_list_date_and_badge.png |
| `TRN-DEF-008` | Medium / P2 | `2674866` | `Verified` | round2_http_db_qa.log (TC-36 PASS: validates boundaries 9 vs 10 chars); ReviewController.php:148 verified (< CONTENT_MIN_LENGTH) |
| `TRN-DEF-009` | Medium / P2 | `aa91c16` | `Verified` | regression_recovery.junit.xml (29/29 PASS); round2_http_db_qa.log (TC-34 PASS); round2_boundary_retests.log (ok 4 PASS: 500->201, 1000->201, 1001->422, has_more=false) |
| `TRN-DEF-010` | Low / P3 | `cdc5829` | `Verified` | regression_recovery.junit.xml (29/29 PASS); round2_boundary_retests.log (ok 5 PASS: 60->200, 61->400); round2_selenium_retests.log (SEL-DEF-010 PASS); R2_TRN-DEF-010_social_zero_like_hidden.png |
| `TRN-DEF-011` | High / P1 | `5e5d677` | `Verified` | jmeter/recovery_10vu.jtl & jmeter/reference_10vu.jtl (150 samples each): Recovery Avg 20.0 ms / p95 46 ms / Max 68 ms / 0.0% err vs Reference Avg 17.5 ms / p95 36 ms / Max 82 ms / 0.0% err (Legacy R1: 275 ms avg) |
| `TRN-DEF-012` | Low / P3 | `5fb5ba6` | `Verified (Static/Parity; SonarQube Blocked)` | logs/static_check_trn_def_012.log (10/10 files match Reference, -127 LOC dead/duplicate code removed); logs/php_lint_recovery.log (182/182 PHP files 0 errors) |

---

## 3. Lưu ý kỹ thuật & Ghi chú đối chiếu yêu cầu

1. **Làm rõ hằng số bình luận (`TRN-DEF-009`):** QA xác nhận ghi chú của Developer là chính xác — cả bản gốc `LocalTour_Project` lẫn `localtour_project_legacy` đều quy định `TourCommentModel::CONTENT_MAX_LENGTH = 1000`. Kiểm thử độc lập Round 2 đã kiểm tra cả 3 mốc: `500` ký tự → HTTP `201`, `1000` ký tự → HTTP `201`, `1001` ký tự → HTTP `422`, và `has_more = false` ở trang cuối.
2. **Mục `TC-38` (upload avatar trong `round2_http_db_qa.log`):** 50/51 ca kiểm thử E2E HTTP/DB đạt PASS; riêng `TC-38` trả HTTP `422` là giới hạn môi trường cục bộ của PHP built-in server trên Windows (đã có từ trước, không phải lỗi hồi quy từ Repair Run 1).
3. **Giới hạn môi trường không che giấu:**
   - SonarQube server cổng `9000` đang tắt → Quality Gate ghi nhận `Blocked/Not Run`.
   - Microsoft Edge WebDriver headless lỗi khởi tạo phiên (`SessionNotCreatedError`) → UI kiểm thử trên Chrome Headless (`5/5 PASS`).
   - VNPay sandbox, VietQR ngân hàng thật, SMTP, Google OAuth, reCAPTCHA tắt trong môi trường cô lập.
   - Chưa thực hiện UAT chính thức (`UAT-01`..`UAT-64`) với đại diện khách hàng PCG.
