# Minh Chứng Chụp Màn Hình Công Cụ QA/QC — LocalTour (2 Vòng: Round 1 Before → Round 2 After + V1.4 Closure)

Thư mục này lưu trữ trọn bộ **14 ảnh chụp màn hình công cụ (`1440×950` PNG)** phục vụ trực tiếp cho **Chương 3, Chương 4 và Chương 5** của báo cáo môn **Đảm bảo & Kiểm soát Chất lượng Phần mềm (SQA/QC)** — dự án **LocalTour**.

Toàn bộ ảnh được chụp tự động bằng **Microsoft EdgeCore `158.0.4370.45`** trực tiếp từ các giao diện công cụ thực tế (**SonarQube Community Build `26.11.0.134175`**, **Apache JMeter `5.6.3` HTML Dashboard**) và từ các log/JSON chạy thật của **Postman CLI `1.96.0`** và **Selenium WebDriver `4.51.0`**. Không có mật khẩu, token hay dữ liệu nhạy cảm trong ảnh.

---

## 1. Bảng Đối Chiếu 2 Vòng (Round 1 Before Repair → Round 2 After Repair & V1.4 Closure)

| Công cụ | Round 1 — Before Repair (Legacy `b6e648c`) | Round 2 — After Repair (Recovery `5fb5ba6`) & V1.4 Closure | Kết quả cải thiện nổi bật |
|---|---|---|---|
| **SonarQube SAST** | `01b_sonarqube_legacy_overview.png`, `02a_sonarqube_legacy_php_s1764.png` | `01a_sonarqube_projects_compare.png`, `01_sonarqube_overview_qg.png`, `02_sonarqube_issues.png` | Loại bỏ hoàn toàn lỗi PHP `php:S1764` (`AdminBookingController.php:L80` — `TRN-DEF-012`); còn `0` PHP Bugs/Code Smells, `8/8` findings còn lại đã triage (`0` true bug). |
| **Apache JMeter** | `04a_jmeter_round1_legacy_10vu.png`, `04b_jmeter_round1_legacy_stats.png` | `04_jmeter_html_recovery_10vu.png`, `03_jmeter_html_dashboard_500.png`, `03b_jmeter_statistics_table_500.png` | Kịch bản 10 VU (`150` mẫu): avg giảm từ **`275.15 ms`** → **`19.97 ms`** (**nhanh hơn 13.8×**); mở rộng tải đại diện 20 VU (`500` mẫu, 5 endpoints): **`500/500 PASS` (`0.00%` lỗi)**, p95 **`486 ms`** `< 3,000 ms`. |
| **Postman CLI (API)** | `05a_postman_round1_legacy_fail.png` | `05_postman_cli_runner_pass.png` | **`20/29` assertions (`9 FAILED`)** trên Legacy → **`29/29 PASS` (`0 FAILED`)** sau sửa lỗi biên (`API-02/04/06/10/12`). |
| **Selenium WebDriver** | `06a_selenium_round1_legacy_fail.png` *(+ 5 ảnh lỗi trình duyệt tại `training/round_01/screenshots/`)* | `06_selenium_edge_pass.png` | Tái hiện **`4 FAILED / 1 PASSED`** lỗi UI trên Legacy (`TRN-DEF-001/003/005/007`) → **`6/6` Edge UI Smoke PASS**, **`TC-38` 6/6 PASS**, **`TC-42` Cold-Cache 20/20 PASS** (`max = 1,757.1 ms < 3,000 ms`). |

---

## 2. Danh Mục Chi Tiết 14 Ảnh Chụp & Chú Thích Gợi Ý Chèn Báo Cáo

### A. Phân tích Tĩnh (SAST) — SonarQube `26.11.0.134175`

1. **`01a_sonarqube_projects_compare.png`** *(So sánh 2 vòng — Chương 4 / Chương 5)*
   - **Nội dung:** Trang `Projects` của SonarQube hiển thị song song dự án **LocalTour Legacy (`localtour-legacy-train`)** và **LocalTour Recovery R2 (`localtour-recovery-r2`)** với Quality Gate `Passed` và các chỉ số Security/Reliability/Maintainability.
   - **Chú thích gợi ý:** *Hình X.1: Giao diện SonarQube so sánh trực tiếp dự án LocalTour Legacy (Round 1) và Recovery (Round 2).*

2. **`01b_sonarqube_legacy_overview.png`** *(Round 1 Before — Chương 4)*
   - **Nội dung:** Trang `Summary` của `localtour-legacy-train` (`b6e648c`, 22k LOC): `Security: 1 (B)`, `Reliability: 8 (C)`, `Maintainability: 1 (A)`.
   - **Chú thích gợi ý:** *Hình X.2: Tổng quan chất lượng mã nguồn LocalTour Legacy (Round 1) trên SonarQube trước khi khắc phục.*

3. **`02a_sonarqube_legacy_php_s1764.png`** *(Round 1 Before — Chương 4)*
   - **Nội dung:** Danh sách Issues lọc theo ngôn ngữ `PHP` trên `localtour-legacy-train`, chỉ rõ lỗi **`php:S1764` (`Identical sub-expressions on both sides of operator "||"`)** mức `Reliability • Medium` tại `app/controllers/AdminBookingController.php:L80` (`TRN-DEF-012`) và cảnh báo cookie `secure` tại `core/Auth.php:L29`.
   - **Chú thích gợi ý:** *Hình X.3: SonarQube phát hiện lỗi logic PHP `php:S1764` (`TRN-DEF-012`) tại `AdminBookingController.php:L80` ở Round 1.*

4. **`01_sonarqube_overview_qg.png`** *(Round 2 After — Chương 4 / Chương 5)*
   - **Nội dung:** Trang `Summary` của `localtour-recovery-r2` (`5fb5ba6`) đạt **Quality Gate: Passed** sau khi xử lý dứt điểm `TRN-DEF-012`.
   - **Chú thích gợi ý:** *Hình X.4: Kết quả Quality Gate `Passed` của phiên bản LocalTour Recovery (Round 2) trên SonarQube.*

5. **`02_sonarqube_issues.png`** *(Round 2 After — Chương 4 / Chương 5)*
   - **Nội dung:** Danh sách `8` cảnh báo mở còn lại trên `localtour-recovery-r2` (`0` PHP Bugs/Code Smells; `8/8` đã phân loại triệt để: 4 False Positive, 3 Intentional A11y/UX, 1 Minor Defer).
   - **Chú thích gợi ý:** *Hình X.5: Danh sách 8 cảnh báo còn lại trên bản Recovery (0 lỗi PHP; 8/8 đã triage trong báo cáo V1.4).*

---

### B. Kiểm thử Hiệu năng — Apache JMeter `5.6.3` HTML Dashboard

6. **`04a_jmeter_round1_legacy_10vu.png`** *(Round 1 Before — Chương 4)*
   - **Nội dung:** JMeter HTML Dashboard cho `legacy_results.jtl` (Round 1 Legacy, 10 VU × 5 loops × 3 endpoints = `150` mẫu): `APDEX = 0.980`, `PASS 100%`.
   - **Chú thích gợi ý:** *Hình X.6: Báo cáo JMeter HTML Dashboard (APDEX & Requests Summary) trên bản Legacy ở Round 1 (10 VU).*

7. **`04b_jmeter_round1_legacy_stats.png`** *(Round 1 Before — Chương 4)*
   - **Nội dung:** Bảng `Statistics` chi tiết của Round 1 Legacy (`150` mẫu, `0.00%` lỗi): `Average = 275.15 ms`, `95th pct = 490.85 ms`, `Max = 621 ms`, `Throughput = 20.08 req/s`.
   - **Chú thích gợi ý:** *Hình X.7: Bảng thống kê thời gian phản hồi JMeter Round 1 Legacy (trung bình 275.15 ms).*

8. **`04_jmeter_html_recovery_10vu.png`** *(Round 2 After — Chương 4 / Chương 5)*
   - **Nội dung:** JMeter HTML Dashboard bản Recovery (`5fb5ba6`) cùng cấu hình 10 VU (`150` mẫu, `0.00%` lỗi): `APDEX = 1.000`, `Average = 19.97 ms` (cải thiện ~13.8× so với Legacy).
   - **Chú thích gợi ý:** *Hình X.8: JMeter HTML Dashboard bản Recovery (Round 2, 10 VU) đạt APDEX 1.000 và trung bình 19.97 ms.*

9. **`03_jmeter_html_dashboard_500.png`** *(V1.4 Closure — Chương 4 / Chương 5)*
   - **Nội dung:** JMeter HTML Dashboard cho kịch bản tải đại diện **500 mẫu** (20 VU × 5 loops × 5 endpoints hỗn hợp): `APDEX = 0.979`, `PASS 100%` (`0` lỗi).
   - **Chú thích gợi ý:** *Hình X.9: JMeter HTML Dashboard kịch bản tải đại diện 500 mẫu (20 VU, 5 endpoints) đạt 100% PASS.*

10. **`03b_jmeter_statistics_table_500.png`** *(V1.4 Closure — Chương 4 / Chương 5)*
    - **Nội dung:** Bảng `Statistics` chi tiết của 500 mẫu: `Error % = 0.00%`, `Average = 280.15 ms`, `95th pct = 486.00 ms`, `99th pct = 700.00 ms`, `Max = 808 ms`, `Throughput = 42.09 req/s` — thỏa mãn `QO-04` / `NFR-03` (`< 3,000 ms`).
    - **Chú thích gợi ý:** *Hình X.10: Bảng Statistics JMeter 500 mẫu xác nhận p95 = 486 ms và max = 808 ms (< 3,000 ms).*

---

### C. Kiểm thử API Tự động — Postman CLI `1.96.0`

11. **`05a_postman_round1_legacy_fail.png`** *(Round 1 Before — Chương 4)*
    - **Nội dung:** Kết quả chạy `LocalTour_Round1_API_Regression.postman_collection.json` trên Legacy (`b6e648c`): **`15` requests, `29` assertions, `9 FAILED`** (`AssertionError` tại `API-02`, `API-04`, `API-06`, `API-10`, `API-12`).
    - **Chú thích gợi ý:** *Hình X.11: Kết quả chạy Postman CLI ở Round 1 trên bản Legacy phát hiện 9/29 assertions thất bại.*

12. **`05_postman_cli_runner_pass.png`** *(Round 2 After — Chương 4 / Chương 5)*
    - **Nội dung:** Kết quả chạy lại bộ hồi quy API trên bản đã sửa: **`15` requests, `29/29` assertions PASS (`0 failed`)**.
    - **Chú thích gợi ý:** *Hình X.12: Kết quả chạy lại Postman CLI ở Round 2 đạt 29/29 assertions PASS (0 lỗi).*

---

### D. Kiểm thử Giao diện (UI E2E & Cold-Cache) — Selenium WebDriver `4.51.0`

13. **`06a_selenium_round1_legacy_fail.png`** *(Round 1 Before — Chương 4)*
    - **Nội dung:** Kết quả chạy `round1_selenium_defects.mjs` trên Legacy (`b6e648c`): **`4 FAILED / 1 PASSED`**, tái hiện các lỗi UI `TRN-DEF-003` (so sánh bị kẹt 2/3 tour), `TRN-DEF-007` (định dạng ngày/badge lọc), `TRN-DEF-001` (tính sai phụ thu theo khách), `TRN-DEF-005` (nhãn tháng `Tháng -0/2026`). *(Lưu ý: 5 ảnh chụp trực tiếp giao diện web bị lỗi tương ứng nằm tại `05_Evidence/training/round_01/screenshots/`.)*
    - **Chú thích gợi ý:** *Hình X.13: Kết quả chạy Selenium WebDriver ở Round 1 tái hiện 4 lỗi UI trên bản Legacy.*

14. **`06_selenium_edge_pass.png`** *(Round 2 After & V1.4 Closure — Chương 4 / Chương 5)*
    - **Nội dung:** Kết quả xác minh bằng **Selenium WebDriver + Microsoft Edge `158.0.4370.45` (EdgeCore)**: Edge Headless UI Smoke **`6/6 PASS`**, `TC-38` Avatar Upload & Password **`6/6 PASS`**, và `TC-42` / `QO-04` 5-Sample Cold-Cache Performance **`20/20 PASS`** (`max = 1,757.1 ms < 3,000 ms`).
    - **Chú thích gợi ý:** *Hình X.14: Kết quả xác minh Selenium trên Microsoft Edge 158 (6/6 UI Smoke, 6/6 TC-38, 20/20 TC-42 Cold-Cache PASS).*

---

## 3. Bảng Kiểm Toàn Vẹn (File Size & SHA-256)

| # | Tên file | Giai đoạn | Kích thước | SHA-256 |
|---|---|---|---:|---|
| 1 | `01a_sonarqube_projects_compare.png` | R1 vs R2 | 167,363 bytes | `344C61506C2D2A77E790A25E9271E16279AAE54F3A40B423963FB6E7E94F8D28` |
| 2 | `01b_sonarqube_legacy_overview.png` | Round 1 (Before) | 134,124 bytes | `FF21C00F422A0098415532F856006BE3ED4FA2D100FC462FF13D9B23BDB283C6` |
| 3 | `02a_sonarqube_legacy_php_s1764.png` | Round 1 (Before) | 156,896 bytes | `A939C52F496259B3E660CF78E67509317E710C87E64376C78AB246C98C2350DD` |
| 4 | `01_sonarqube_overview_qg.png` | Round 2 (After) | 134,857 bytes | `BF0EC32BDC9937F504065EA2AB296CFDBB7E90F2448C005A37573CCBEAA94F94` |
| 5 | `02_sonarqube_issues.png` | Round 2 (After) | 164,626 bytes | `C7BFD41D34981B0A3F1ECCA9AF30DAA223FC96A37A3CCA7245555FFD97C8025C` |
| 6 | `04a_jmeter_round1_legacy_10vu.png` | Round 1 (Before) | 59,051 bytes | `A772446E0E91B3BCF6AE5C938429E1593EC2F4E760A967BDD20913EBE2A6D024` |
| 7 | `04b_jmeter_round1_legacy_stats.png` | Round 1 (Before) | 50,848 bytes | `5833B42E8CDEE342FBF9FF314FFCDF24C8EC2DACA89132C0AB5E9684134CFDDD` |
| 8 | `04_jmeter_html_recovery_10vu.png` | Round 2 (After) | 58,250 bytes | `F11B7E9CB639BFF7B2539033B8BB8965102B89651CB67CF2D0A2CEB188FC9DDA` |
| 9 | `03_jmeter_html_dashboard_500.png` | V1.4 Closure | 54,833 bytes | `C86D753106E58CCE1EFAA63C8DAF87D8FE0CCE24BD68B23CF8193A224F3BFA53` |
| 10 | `03b_jmeter_statistics_table_500.png` | V1.4 Closure | 54,746 bytes | `67ECBC85AD9B307A6588B67CE748D63690A96CA2EC40985C7A46A10D024E5FD9` |
| 11 | `05a_postman_round1_legacy_fail.png` | Round 1 (Before) | 99,235 bytes | `9D37BE08D72E275DF33C68FCB1EAAE0DA9EFB6164EA017BB5914F9D6B7177BEF` |
| 12 | `05_postman_cli_runner_pass.png` | Round 2 (After) | 64,330 bytes | `1EBBEE81C68596426134AAB6565DB7C15F50B82AC6F8C8009BA1C3EDE224647C` |
| 13 | `06a_selenium_round1_legacy_fail.png` | Round 1 (Before) | 80,612 bytes | `521DCC47273361B006C7C35F2C25545F33D1EF0396E17B5F7C8F647DC0A7C72B` |
| 14 | `06_selenium_edge_pass.png` | Round 2 + V1.4 | 77,756 bytes | `BF8866A718794CE062C0CE75E7CE87BDC5DEB90D5E57826E815367B70CD611B4` |

---

## 4. Liên Kết Tới Các Ảnh Chụp Giao Diện Ứng Dụng Khác (Đã Có Sẵn)

- **5 ảnh lỗi giao diện Round 1 (trên trình duyệt thật):** `05_Evidence/training/round_01/screenshots/` (`TRN-DEF-001`, `TRN-DEF-003`, `TRN-DEF-005`, `TRN-DEF-007`, `TRN-DEF-010`).
- **Ảnh minh chứng VNPAY Sandbox & VietQR (`TC-09/10/12`):** `05_Evidence/supplementary/2026-12-02-payment-manual/` (nếu có kèm theo từ Handoff `v1.5`).
