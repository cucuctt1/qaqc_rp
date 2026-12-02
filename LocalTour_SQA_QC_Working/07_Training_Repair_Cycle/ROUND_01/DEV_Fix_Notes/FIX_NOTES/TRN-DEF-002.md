# FIX NOTE — TRN-DEF-002

| Thuộc tính | Giá trị |
|---|---|
| **Original QA Defect ID** | `TRN-DEF-002` |
| **Original QA Report Reference** | `../QA_Feedback/BUG_REPORTS/TRN-DEF-002.md` |
| **Reported Severity / Priority** | High / P1 |
| **Affected Requirement / US / TC / UAT** | `FR-05` · `US-08` · `TC-08` · `UAT-17` |
| **Fix Commit** | `5c05489` (`fix(TRN-DEF-002): correct inclusive capacity and max-passenger boundary checks`) |
| **Developer Verification Status** | **Implemented and developer-tested** (`Fixed — Retest Pending`) |

## 1. DEV Response
DEV Response — `TRN-DEF-002`: Lỗi lệch biên 1 đơn vị (`off-by-one`) đã được tái hiện bằng Postman (`API-10` FAIL trên `b6e648c`). Điều tra xác nhận 4 vị trí lệch biên đồng thời trên PHP và JavaScript. Toàn bộ 4 điều kiện biên đã được khôi phục về chuẩn inclusive và xác minh bằng Postman CLI (`API-10` PASS) và kiểm thử HTTP biên `20` vs `21` hành khách.

## 2. Root Cause & Technical Explanation
- **Relevant Source Locations:**
  - `src/app/controllers/ScheduleController.php:69` (`availability()`)
  - `src/app/controllers/BookingController.php:250` (`validate()`)
  - `src/public/assets/js/tour-detail.js:174` (`render()`)
  - `src/public/assets/js/booking.js:127` (`maxGuests()`)
- **Confirmed Root Cause:** Toàn bộ 4 phép kiểm tra biên sức chứa/số khách bị lệch đi 1 đơn vị (`< $remaining` thay vì `<= $remaining`, `>= PASSENGERS_MAX` thay vì `> PASSENGERS_MAX`, `total >= max - 1` thay vì `total >= max`, và `Math.min(maxGroup, remaining) - 1`).

## 3. Repair Strategy & Actual Changes
- `ScheduleController.php`: `'enough' => $bookable && $people <= $maxGroup && $people <= $remaining`.
- `BookingController.php`: `elseif (count($entries) > BookingModel::PASSENGERS_MAX)`.
- `tour-detail.js`: `row.$inc.prop('disabled', total >= max)`.
- `booking.js`: `return Math.max(1, remaining > 0 ? Math.min(maxGroup, remaining) : maxGroup)`.
- **Database Migration:** Không yêu cầu.

## 4. Developer Verification Results
- **Before Repair (`b6e648c`):** Postman `API-10` FAIL (`enough=false` khi `people == remaining`).
- **After Repair (`5fb5ba6`):**
  - Postman `API-10` PASS (`enough=true` khi `people == remaining`, tổng `29/29` assertions PASS).
  - HTTP boundary test (`DEV-HTTP-002`): 21 hành khách trả HTTP `422` (`Mỗi đơn tối đa 20 khách.`); 20 hành khách vượt qua kiểm tra `PASSENGERS_MAX` (không còn báo lỗi giới hạn 20 khách).
- **Evidence Links:** `05_Evidence/training/round_01/dev_run_01/postman/after_round1_postman_junit.xml`, `05_Evidence/training/round_01/dev_run_01/selenium/dev_run1_verification_results.json`.

## 5. Side Effects, Limitations & Retest Scope
- **Potential Side Effects:** Trung bình — liên quan trực tiếp đến sức chứa đặt chỗ; cần QA chạy lại kiểm thử tranh chấp chỗ đồng thời trên 2 worker.
- **Recommended QA Retest:** `TC-08`, `UAT-17`, `API-10` (đặt đủ `remaining` chỗ, đặt 20 khách hợp lệ, từ chối 21 khách).
- **Required Regression Cases:** `TC-05`, `TC-06`, kiểm thử concurrency 2 worker.
- **Rollback Instructions:** `git -C localtour_project_recovery revert 5c05489`.
