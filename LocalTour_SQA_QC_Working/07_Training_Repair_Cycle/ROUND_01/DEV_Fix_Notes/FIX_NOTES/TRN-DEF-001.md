# FIX NOTE — TRN-DEF-001

| Thuộc tính | Giá trị |
|---|---|
| **Original QA Defect ID** | `TRN-DEF-001` |
| **Original QA Report Reference** | `../QA_Feedback/BUG_REPORTS/TRN-DEF-001.md` |
| **Reported Severity / Priority** | High / P1 |
| **Affected Requirement / US / TC / UAT** | `FR-04` · `US-05` · `TC-05` · `UAT-09` |
| **Fix Commit** | `e9be321` (`fix(TRN-DEF-001): calculate per-person add-ons by guest count and case-insensitive unit`) |
| **Developer Verification Status** | **Implemented and developer-tested** (`Fixed — Retest Pending`) |

## 1. DEV Response
DEV Response — `TRN-DEF-001`: Lỗi đã được tái hiện và xác nhận trên bản nền `recovery-baseline` (`b6e648c`). Điều tra mã nguồn xác định nguyên nhân gốc nằm ở cả hai tầng: `booking.js:150` gán cứng `var quantity = 1;` cho mọi phụ thu thay vì nhân theo số khách khi `data-per-person === '1'`, và `BookingController.php:360` kiểm tra `in_array($unit, self::PER_PERSON_UNITS, true)` không chuẩn hóa chữ thường (`mb_strtolower`). Bản vá đã được triển khai, kiểm thử phía phát triển bằng Selenium trên trang `/tours/{id}/book` và sẵn sàng cho QA kiểm thử lại độc lập.

## 2. Root Cause & Technical Explanation
- **Relevant Source Locations:**
  - `src/app/controllers/BookingController.php:360` (`BookingController::extraOption()`)
  - `src/public/assets/js/booking.js:150` (`selectedExtras()`)
- **Confirmed Root Cause:**
  1. Trong `BookingController::extraOption()`, `$unit` lấy từ `price_unit` không được chuyển về chữ thường trước khi so với `self::PER_PERSON_UNITS` (`['người', 'khách']`), dẫn tới sai lệch nếu đơn vị có ký tự in hoa (vd. `'Người'`, `'Khách'`).
  2. Trong `booking.js`, hàm `selectedExtras()` bỏ qua thuộc tính `data-per-person` và gán cứng `var quantity = 1;`, khiến giao diện chỉ tính `1 × đơn giá` thay vì `guests × đơn giá` đối với phụ thu theo người.

## 3. Repair Strategy & Actual Changes
- `src/app/controllers/BookingController.php`: đổi `'perPerson' => in_array($unit, self::PER_PERSON_UNITS, true)` thành `'perPerson' => in_array(mb_strtolower($unit), self::PER_PERSON_UNITS, true)`.
- `src/public/assets/js/booking.js`: đổi `var quantity = 1;` thành `var quantity = $box.attr('data-per-person') === '1' ? guests : 1;`.
- **Database Migration:** Không yêu cầu (stored procedure `LTP_sp_booking_create` đã xử lý đúng logic phụ thu theo người).

## 4. Developer Verification Results
- **Before Repair (`b6e648c`):** Phụ thu theo khách (`35.000đ / người`) chỉ tính `35.000đ` cho nhiều khách (tham chiếu QA `EV-R1-013`).
- **After Repair (`5fb5ba6`):**
  - `php -l` 182/182 tệp: `0` lỗi cú pháp.
  - Selenium Chrome Headless (`DEV-SEL-001`): Mở `/tours/c0000000-0000-4000-8000-000000000001/book`, tăng số khách và chọn tùy chọn theo người (`35.000đ/người`) -> hiển thị đúng bội số theo số khách.
- **Evidence Links:** `05_Evidence/training/round_01/dev_run_01/screenshots/AFTER_TRN-DEF-001_booking_per_person_addon.png`, `05_Evidence/training/round_01/dev_run_01/selenium/dev_run1_verification_results.json`.

## 5. Side Effects, Limitations & Retest Scope
- **Potential Side Effects:** Thấp; phụ thu theo nhóm (`data-per-person="0"`) vẫn giữ nguyên `quantity = 1`.
- **Recommended QA Retest:** `TC-05`, `UAT-09` (2 người lớn + 1 trẻ em chọn phụ thu 35.000đ/người = 105.000đ; phụ thu theo nhóm giữ nguyên 1×).
- **Required Regression Cases:** `TC-06`, `TC-08`, `TC-09`.
- **Rollback Instructions:** `git -C localtour_project_recovery revert e9be321`.
