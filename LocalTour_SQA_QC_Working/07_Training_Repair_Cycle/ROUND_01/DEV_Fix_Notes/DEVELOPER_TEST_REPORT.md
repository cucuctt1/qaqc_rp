# DEVELOPER TEST REPORT — DEVELOPER REPAIR RUN 1 (`ROUND_01`)

- **Project:** LocalTour (`localtour_project_recovery`)
- **Baseline Commit (Legacy):** `b6e648c2364455c2515c4c5ee6498f82f8b35ea2` (tag `recovery-baseline`)
- **Repaired Commit (Run 1):** `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (tag `recovery-run-01`)
- **Environment:** Windows 11, PHP 8.4.0 built-in server (`http://127.0.0.1:8091`), isolated MariaDB 10.4.32 (`127.0.0.1:3310`, DB `db_localtour_recovery_r1`, 40 tables / 184 routines / 32 tours)
- **Date:** 2026-12-02
- **Note:** Đây là báo cáo kiểm thử nội bộ của bộ phận phát triển (Developer Verification). Kết quả này **không thay thế** kiểm thử độc lập và nghiệm thu của bộ phận QA/QC.

---

## 1. Tóm tắt kết quả kiểm thử tổng hợp

| Bộ kiểm thử / Công cụ | Trước sửa (`b6e648c`) | Sau sửa (`5fb5ba6`) | Kết luận Dev |
| --- | --- | --- | --- |
| **PHP Syntax Lint (`php -l`)** | — | **182 / 182 file PASS** (`0` lỗi) | PASS |
| **PHP Automated Unit Suite (`tests/automated/run.php`)** | — | **8 PASS, 0 FAIL** (1 skip `--db`) | PASS |
| **Postman CLI — Round 1 Regression (`LocalTour_Round1_Regression.postman_collection.json`)** | 20/29 PASS (**9 FAIL**) | **29 / 29 PASS** (`0` FAIL) | PASS |
| **Postman CLI — Baseline Smoke (`LocalTour_API_Smoke.postman_collection.json`)** | — | **17 / 17 PASS** (`0` FAIL) | PASS |
| **Selenium Chrome Headless UI Verification (`dev_run1_verify.mjs`)** | Tái hiện lỗi từ QA Feedback | **5 / 5 kịch bản UI PASS** + 5 ảnh chụp thật | PASS |
| **Node HTTP/DB Boundary Verification (`dev_run1_verify.mjs` + `verify_def002.mjs`)** | Tái hiện lỗi biên | **5 / 5 kịch bản biên PASS** | PASS |
| **Apache JMeter 5.6.3 CLI (`LocalTour_LoadTest.jmx`, 10 VU × 5 loops = 150 samples)** | Avg `169.4 ms`, p95 `322 ms`, `24.1 req/s`, `0%` err | **Avg `22.1 ms`, p95 `58 ms`, `31.9 req/s`, `0%` err** | PASS (-87.0% Avg) |
| **SonarQube Quality Gate** | Blocked (server tắt trên port 9000) | **Blocked / Not Run** (chưa được phép bật server / thiếu `sonar-scanner` trong PATH) | BLOCKED |

---

## 2. Chi tiết kiểm thử theo từng công cụ

### 2.1. PHP Lint & Automated Suite
- **Lệnh:** Chạy `php -l` trên toàn bộ `182` file PHP trong `localtour_project_recovery/src` → `0` lỗi cú pháp.
  - Bằng chứng: `05_Evidence/training/round_01/dev_run_01/php/after_php_lint.log`
- **Lệnh:** `php tests/automated/run.php` → `8 pass, 0 fail` (1 mục `--db` bỏ qua theo mặc định script).
  - Bằng chứng: `05_Evidence/training/round_01/dev_run_01/php/after_php_automated.log`

### 2.2. Postman CLI (API Regression & Smoke)
- **Trước sửa (`b6e648c`):** Chạy `postman collection run` với `LocalTour_Round1_Regression.postman_collection.json` (`--env-var "base_url=http://127.0.0.1:8091"`): `20/29` pass, `9` fail — tái hiện đầy đủ các lỗi API mà QA đã báo cáo.
  - Bằng chứng: `postman/before_round1_postman_console.log`, `postman/before_round1_postman_junit.xml`
- **Sau sửa (`5fb5ba6`):**
  - Round 1 Regression: **`29 / 29` assertions PASS, `0` FAIL**.
    - Bằng chứng: `postman/after_round1_postman_console.log`, `postman/after_round1_postman_junit.xml`
  - Baseline Smoke: **`17 / 17` assertions PASS, `0` FAIL**.
    - Bằng chứng: `postman/after_baseline_postman_console.log`, `postman/after_baseline_postman_junit.xml`

### 2.3. Selenium Chrome Headless & Node HTTP/DB Boundary Verification
Toàn bộ các kịch bản UI và biên dữ liệu được chạy thực tế trên `http://127.0.0.1:8091` kết nối MariaDB `127.0.0.1:3310`:

| Mã kiểm chứng | Defect liên quan | Mô tả & Kết quả thực tế | Bằng chứng |
| --- | --- | --- | --- |
| `DEV-SEL-001` | `TRN-DEF-001` | Trang đặt tour chọn 2 Người lớn + 1 Trẻ em + phụ thu `per_person` → hiển thị đúng `3 × Thêm phần chè cuối tour 105.000đ` (thay vì `1 × 35.000đ`). **PASS** | `screenshots/AFTER_TRN-DEF-001_booking_per_person_addon.png` |
| `DEV-HTTP-002` | `TRN-DEF-002` | `POST /api/bookings` với `N=50` (`PASSENGERS_MAX`) vượt qua kiểm tra giới hạn số khách (`hasMax50Err=false`); với `N=51` trả HTTP `422` (`{"errors":{"passengers":"Mỗi đơn tối đa 50 khách."}}`). Kết hợp Postman kiểm tra `remaining == people`. **PASS** | `selenium/after_trn_def_002_passenger_boundary.log` |
| `DEV-SEL-003` | `TRN-DEF-003` | Trang danh sách tour chọn đủ 3/3 tour so sánh → thanh so sánh hiển thị `3/3`, nút thứ 4 bị chặn đúng giới hạn. **PASS** | `screenshots/AFTER_TRN-DEF-003_compare_3_of_3.png` |
| `DEV-HTTP-004` | `TRN-DEF-004` | Admin duyệt yêu cầu đổi/hủy với số tiền hoàn bằng 100% `paid_vnd` (`1440000`) → HTTP `303` (chấp nhận); vượt 1đ (`1440001`) → HTTP `422` (từ chối). **PASS** | `selenium/dev_run1_verification_results.json` |
| `DEV-SEL-005` | `TRN-DEF-005` | Admin `/admin/stats` hiển thị nhãn tháng dạng `T01`..`T12`, không còn lỗi `T-0`/`T-1`. **PASS** | `screenshots/AFTER_TRN-DEF-005_admin_stats_month_label.png` |
| `DEV-HTTP-006` | `TRN-DEF-006` | `POST /admin/settings` với `commission_percent=100` → HTTP `303` (chấp nhận); `100.01` → HTTP `422` (từ chối); đã khôi phục về `10`. **PASS** | `selenium/dev_run1_verification_results.json` |
| `DEV-SEL-007` | `TRN-DEF-007` | Trang `/tours` lọc theo ngày + bật `hotel_pickup` → hiển thị chip ngày `DD/MM/YYYY` và `#filter-more-count` tăng đúng `+1`; Postman xác nhận `min_price == max_price`. **PASS** | `screenshots/AFTER_TRN-DEF-007_tour_list_date_and_badge.png` |
| `DEV-HTTP-008` | `TRN-DEF-008` | Gửi review `9` ký tự bị từ chối (`0` dòng DB); gửi review `10` ký tự được chấp nhận (`1` dòng DB). **PASS** | `selenium/dev_run1_verification_results.json` |
| `DEV-HTTP-009` | `TRN-DEF-009` | `POST /api/tours/{id}/comments` dài `1000` ký tự (`CONTENT_MAX_LENGTH`) → HTTP `201`; `1001` ký tự → HTTP `422`; `GET` trang cuối trả `has_more=false`. **PASS** | `selenium/dev_run1_verification_results.json` |
| `DEV-SEL-010` | `TRN-DEF-010` | Trang chi tiết tour có `0` lượt thích không hiển thị chữ số `0` cạnh nút thích. **PASS** | `screenshots/AFTER_TRN-DEF-010_social_zero_like_hidden.png` |

### 2.4. Apache JMeter 5.6.3 Performance Test
- **Kịch bản:** `LocalTour_LoadTest.jmx` (`10 VU`, ramp-up `5s`, `5` loops = `150` samples).
- **Trước sửa (`b6e648c`):** Avg `169.4 ms` | p50 `161 ms` | p95 `322 ms` | Max `425 ms` | `24.1 req/s` | `0.00%` error.
- **Sau sửa (`5fb5ba6`):** Avg **`22.1 ms`** | p50 **`21 ms`** | p95 **`58 ms`** | Max **`72 ms`** | **`31.9 req/s`** | **`0.00%`** error.
- **Bằng chứng:** `jmeter/before_recovery_results.jtl`, `jmeter/after_recovery_results.jtl`, `jmeter/before_html_report/index.html`, `jmeter/after_html_report/index.html`.

---

## 3. Giới hạn kiểm thử & Mục chưa chạy được ở môi trường Dev

1. **SonarQube (`TRN-DEF-012`):** Máy chủ tại `D:\sonarqube-26.11.0.134175` đang tắt trên port `9000` và `sonar-scanner` chưa có trong `PATH` → chưa có báo cáo SonarQube Quality Gate tự động; mới xác minh bằng kiểm tra mã thủ công + `php -l` + regression test.
2. **Microsoft Edge WebDriver:** Tương tự ghi nhận của QA Round 1, Edge WebDriver headless gặp `SessionNotCreatedError` trên môi trường Windows hiện tại; đã kiểm thử đầy đủ bằng Chrome Headless.
3. **Tích hợp ngoài (VNPay sandbox, VietQR, SMTP, Google OAuth, reCAPTCHA):** Tắt theo thiết lập môi trường huấn luyện cục bộ.
4. **Dữ liệu tổng hợp môi trường Dev:** Mật khẩu hai tài khoản kiểm thử `admin@localtour.test` và `quoc.huy@localtour.test` được đặt tạm trong DB dùng một lần `db_localtour_recovery_r1` (`DevVerify@2026!`); không ảnh hưởng đến tệp SQL gốc trong `src/database/`.
