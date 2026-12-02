# DEV Fix Note — `TRN-DEF-008`

- **Defect ID:** `TRN-DEF-008`
- **Title:** Đánh giá tour (`ReviewController`) từ chối nội dung đúng biên tối thiểu 10 ký tự (`<=` thay vì `<`)
- **QA Severity / Priority:** Medium / P2
- **Developer Run:** Developer Repair Run 1 (`ROUND_01`)
- **Commit:** `2674866` (`fix(TRN-DEF-008): allow exact 10-character review content in ReviewController`)
- **Developer Status:** `Fixed — Retest Pending`

---

## 1. Root Cause Analysis

- Trong `src/app/controllers/ReviewController.php` (dòng 148), bản `localtour_project_legacy` kiểm tra độ dài nội dung đánh giá bằng điều kiện `$length <= ReviewModel::CONTENT_MIN_LENGTH` (`CONTENT_MIN_LENGTH = 10`).
- Điều này làm từ chối đánh giá hợp lệ có đúng 10 ký tự, trái với yêu cầu tối thiểu 10 ký tự và bản tham chiếu `LocalTour_Project` (`$length < ReviewModel::CONTENT_MIN_LENGTH`).

## 2. Targeted Code Changes

| File | Line | Before (`b6e648c`) | After (`5fb5ba6`) |
| --- | --- | --- | --- |
| `src/app/controllers/ReviewController.php` | 148 | `if ($length <= ReviewModel::CONTENT_MIN_LENGTH)` | `if ($length < ReviewModel::CONTENT_MIN_LENGTH)` |

## 3. Developer Verification Evidence

- **PHP Syntax Lint:** `182/182` file pass (`after_php_lint.log`).
- **Node HTTP/DB Verification (`DEV-HTTP-008`):** Tạo booking đã hoàn thành (`completed`) cho khách `quoc.huy@localtour.test` trong DB dev:
  - Gửi đánh giá dài **9 ký tự** → bị từ chối, `0` bản ghi được tạo trong bảng `reviews`.
  - Gửi đánh giá dài **10 ký tự** → được chấp nhận, `1` bản ghi được lưu thành công trong bảng `reviews`.
- **Log:** `05_Evidence/training/round_01/dev_run_01/selenium/dev_run1_verification_results.json`.

## 4. Regression & Side-Effect Assessment

- Chỉ thay đổi toán tử biên tối thiểu tại `ReviewController.php:148`; các kiểm tra sở hữu booking, trạng thái `completed`, chống đánh giá trùng và giới hạn độ dài tối đa không thay đổi.
- QA đề nghị retest: gửi review 9 ký tự (từ chối), 10 ký tự (chấp nhận), và chuỗi 10 ký tự tiếng Việt có dấu (xác nhận `mb_strlen`).
