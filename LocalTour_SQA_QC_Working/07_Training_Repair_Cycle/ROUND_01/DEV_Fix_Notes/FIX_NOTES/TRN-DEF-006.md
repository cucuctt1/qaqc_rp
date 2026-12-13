# DEV Fix Note — `TRN-DEF-006`

- **Defect ID:** `TRN-DEF-006`
- **Title:** Cấu hình phí hoa hồng Admin từ chối giá trị biên hợp lệ `100%` (`< 100` thay vì `<= 100`)
- **QA Severity / Priority:** Medium / P2
- **Developer Run:** Developer Repair Run 1 (`ROUND_01`)
- **Commit:** `3a79a73` (`fix(TRN-DEF-006): allow inclusive 100% commission boundary in AdminSettingController`)
- **Developer Status:** `Fixed — Retest Pending`

---

## 1. Root Cause Analysis

- Trong `src/app/controllers/AdminSettingController.php` (dòng 88), điều kiện kiểm tra phạm vi hợp lệ của `commission_percent` trên bản `localtour_project_legacy` là `$value >= 0 && $value < 100`.
- Theo đặc tả nghiệp vụ và bản tham chiếu `LocalTour_Project`, tỷ lệ hoa hồng hợp lệ nằm trong đoạn kín `[0, 100]` (`<= 100`). Toán tử `< 100` khiến giá trị biên hợp lệ `100` bị từ chối với HTTP 422.

## 2. Targeted Code Changes

| File | Line | Before (`b6e648c`) | After (`5fb5ba6`) |
| --- | --- | --- | --- |
| `src/app/controllers/AdminSettingController.php` | 88 | `if ($value >= 0 && $value < 100)` | `if ($value >= 0 && $value <= 100)` |

## 3. Developer Verification Evidence

- **PHP Syntax Lint:** `182/182` file pass (`after_php_lint.log`).
- **Node HTTP/DB Verification (`DEV-HTTP-006`):**
  - `POST /admin/settings` với `commission_percent=100` → HTTP `303` (cập nhật thành công, lưu vào DB).
  - `POST /admin/settings` với `commission_percent=100.01` → bị từ chối với HTTP `422`.
  - Sau khi kiểm chứng đã khôi phục lại giá trị `commission_percent=10` trong DB môi trường dev.
- **Log:** `05_Evidence/training/round_01/dev_run_01/selenium/dev_run1_verification_results.json`.

## 4. Regression & Side-Effect Assessment

- Chỉ ảnh hưởng biên trên `100` của trường `commission_percent`; các giá trị âm (`< 0`), giá trị vượt ngưỡng (`> 100`) và giá trị không phải số vẫn bị từ chối như cũ.
- QA đề nghị retest: kiểm tra biên `0`, `100`, `100.01`, `-0.01` qua giao diện `/admin/settings`.
