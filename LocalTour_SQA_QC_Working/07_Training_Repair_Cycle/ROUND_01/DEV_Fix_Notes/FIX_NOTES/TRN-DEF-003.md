# FIX NOTE — TRN-DEF-003

| Thuộc tính | Giá trị |
|---|---|
| **Original QA Defect ID** | `TRN-DEF-003` |
| **Original QA Report Reference** | `../QA_Feedback/BUG_REPORTS/TRN-DEF-003.md` |
| **Reported Severity / Priority** | High / P1 |
| **Affected Requirement / US / TC / UAT** | `FR-15` · `US-04` · `TC-04` · `UAT-05` |
| **Fix Commit** | `539dfdb` (`fix(TRN-DEF-003): allow comparing up to 3 tours on API and UI`) |
| **Developer Verification Status** | **Implemented and developer-tested** (`Fixed — Retest Pending`) |

## 1. DEV Response
DEV Response — `TRN-DEF-003`: Lỗi giới hạn so sánh tối đa 2 tour thay vì 3 tour đã được tái hiện trên `b6e648c` qua Postman (`API-06` trả HTTP 422). Sửa đồng bộ điều kiện biên tại `CompareController.php` và `compare.js`; đã xác minh bằng Postman (`API-06` trả 200 với 3 tour, `API-07` trả 422 với 4 tour) và Selenium Chrome (`3/3` tour trên UI, chặn tour thứ 4).

## 2. Root Cause & Technical Explanation
- **Relevant Source Locations:**
  - `src/app/controllers/CompareController.php:63` (`apiIndex()`)
  - `src/public/assets/js/compare.js:114` (`toggle()`)
- **Confirmed Root Cause:** API kiểm tra `count($ids) >= CompareModel::MAX_TOURS` (`3`) nên từ chối ngay khi gửi đúng 3 tour; UI kiểm tra `items.length >= MAX - 1` (`2`) nên chặn khi bấm chọn tour thứ 3.

## 3. Repair Strategy & Actual Changes
- `CompareController.php`: đổi `if (count($ids) >= CompareModel::MAX_TOURS)` thành `if (count($ids) > CompareModel::MAX_TOURS)`.
- `compare.js`: đổi `if (items.length >= MAX - 1)` thành `if (items.length >= MAX)`.
- **Database Migration:** Không yêu cầu.

## 4. Developer Verification Results
- **Before Repair (`b6e648c`):** Postman `API-06` FAIL (HTTP 422 với 3 tour).
- **After Repair (`5fb5ba6`):**
  - Postman `API-06` PASS (HTTP 200, `tours.length = 3`), `API-07` PASS (HTTP 422 với 4 tour).
  - Selenium Chrome (`DEV-SEL-003`): bấm chọn 4 thẻ trên `/tours`, `window.LocalTourCompare.list().length === 3`.
- **Evidence Links:** `05_Evidence/training/round_01/dev_run_01/postman/after_round1_postman_junit.xml`, `05_Evidence/training/round_01/dev_run_01/screenshots/AFTER_TRN-DEF-003_compare_3_of_3.png`.

## 5. Side Effects, Limitations & Retest Scope
- **Potential Side Effects:** Thấp.
- **Recommended QA Retest:** `TC-04`, `UAT-05`, `API-06`, `API-07`.
- **Required Regression Cases:** `TC-01`, `TC-03` (giữ danh sách so sánh khi tải lại trang).
- **Rollback Instructions:** `git -C localtour_project_recovery revert 539dfdb`.
