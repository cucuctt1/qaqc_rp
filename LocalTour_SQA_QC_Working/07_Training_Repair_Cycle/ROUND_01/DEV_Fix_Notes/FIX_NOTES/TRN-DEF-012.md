# DEV Fix Note — `TRN-DEF-012`

- **Defect ID:** `TRN-DEF-012`
- **Title:** Code smells & maintainability issues (mã chết, hàm trùng lặp, khối `catch` rỗng, biến không dùng, so sánh boolean dư thừa) trên 9 PHP controllers và `app.js`
- **QA Severity / Priority:** Low / P3
- **Developer Run:** Developer Repair Run 1 (`ROUND_01`)
- **Commit:** `5fb5ba6` (`refactor(TRN-DEF-012): remove dead code, duplicate helpers, empty catches, and code smells`)
- **Developer Status:** `Fixed — Retest Pending (SonarQube Verification Blocked)`

---

## 1. Root Cause Analysis

Kiểm tra tĩnh phát hiện các vấn đề chất lượng mã nguồn (code smells / maintainability) được cấy vào 9 PHP controller và 1 tệp JavaScript trên `localtour_project_legacy`:
- Các nhánh mã chết (dead code), hàm `private` trùng lặp không được gọi, biến cục bộ khai báo nhưng không sử dụng.
- Khối `catch` rỗng nuốt ngoại lệ không xử lý.
- Biểu thức kiểm tra boolean dư thừa (ví dụ `=== true` / `=== false` không cần thiết) trong `public/assets/js/app.js`.

## 2. Targeted Code Changes

Dọn sạch code smells mà không làm thay đổi hành vi nghiệp vụ trên 10 tệp:
1. `src/app/controllers/AccountController.php`
2. `src/app/controllers/AdminBookingController.php`
3. `src/app/controllers/AdminCommentController.php`
4. `src/app/controllers/AdminPayoutController.php`
5. `src/app/controllers/AdminReviewController.php`
6. `src/app/controllers/AdminTourController.php`
7. `src/app/controllers/CustomerBookingController.php`
8. `src/app/controllers/HostTourController.php`
9. `src/app/controllers/PageController.php`
10. `src/public/assets/js/app.js`

Chi tiết đối chiếu từng tệp xem tại `STATIC_ANALYSIS_COMPARISON.md`.

## 3. Developer Verification Evidence & Limitation

- **PHP Syntax Lint (`php -l`):** `182/182` tệp PHP hợp lệ, `0` lỗi cú pháp (`05_Evidence/training/round_01/dev_run_01/php/after_php_lint.log`).
- **PHP Automated Test Suite (`tests/automated/run.php`):** `8 pass, 0 fail` (`after_php_automated.log`).
- **Postman Regression & Baseline Smoke:** `29/29` và `17/17` assertions PASS, xác nhận không gây regression hành vi.
- **Giới hạn môi trường (SonarQube Blocked):** Máy chủ SonarQube tại `D:\sonarqube-26.11.0.134175` đang tắt (port `9000` không lắng nghe) và `sonar-scanner` chưa có trong `PATH`. Developer không tự ý khởi động/cài đặt dịch vụ ngoài phạm vi cho phép và **không bịa số liệu SonarQube**. Việc xác minh SonarQube Quality Gate chính thức được ghi nhận là **Blocked** và cần QA/người dùng kích hoạt SonarQube ở vòng kiểm định độc lập.

## 4. Regression & Side-Effect Assessment

- Chỉ xóa mã chết, hàm trùng không dùng, khối catch rỗng và biểu thức thừa; không sửa đổi logic định tuyến, kiểm quyền hay dữ liệu phản hồi.
- QA đề nghị retest: chạy `sonar-scanner` trên commit `5fb5ba6` khi SonarQube sẵn sàng, kết hợp kiểm tra hồi quy smoke trên các trang Account, Admin, Customer Booking, Host Tour và tĩnh `PageController`.
