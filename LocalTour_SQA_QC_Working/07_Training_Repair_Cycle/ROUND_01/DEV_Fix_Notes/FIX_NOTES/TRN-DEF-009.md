# DEV Fix Note — `TRN-DEF-009`

- **Defect ID:** `TRN-DEF-009`
- **Title:** Bình luận tour (`TourCommentController` & `tour-comments.js`) sai cờ phân trang `has_more`, từ chối bình luận đúng độ dài tối đa (`>=` thay vì `>`) và ẩn/hiện bộ đếm sai khi `total == 0`
- **QA Severity / Priority:** Medium / P2
- **Developer Run:** Developer Repair Run 1 (`ROUND_01`)
- **Commit:** `aa91c16` (`fix(TRN-DEF-009): fix comment has_more boundary, max length boundary, and zero-count badge`)
- **Developer Status:** `Fixed — Retest Pending`

---

## 1. Root Cause Analysis

Ba lỗi biên trong module bình luận tour trên `localtour_project_legacy`:
1. `src/app/controllers/TourCommentController.php` (`index`): tính `$hasMore = ($offset + count($items)) <= $total` thay vì `< $total`. Khi đang ở trang cuối cùng (`offset + count === total`), API vẫn trả `has_more: true`, khiến UI hiển thị nút "Xem thêm" dù đã hết dữ liệu.
2. `src/app/controllers/TourCommentController.php` (`store`): kiểm tra `mb_strlen($content) >= TourCommentModel::CONTENT_MAX_LENGTH` thay vì `>`, làm từ chối bình luận có độ dài đúng bằng `CONTENT_MAX_LENGTH`.
3. `src/public/assets/js/tour-comments.js` (dòng 63): điều kiện hiển thị số lượng bình luận dùng `state.total >= 0` (hoặc điều kiện sai biên 0) thay vì `state.total > 0`.

### Ghi chú minh bạch về hằng số `CONTENT_MAX_LENGTH`
- Báo cáo bug `TRN-DEF-009` của QA đề cập mức biên 500 ký tự, tuy nhiên cả `LocalTour_Project` (tham chiếu gốc) và `localtour_project_legacy` đều định nghĩa `TourCommentModel::CONTENT_MAX_LENGTH = 1000` (`src/app/models/TourCommentModel.php:16`).
- Developer giữ nguyên hằng số gốc `1000` theo ground truth và không tự ý thay đổi đặc tả; việc sửa `>=` thành `>` đảm bảo cả bình luận 500 ký tự và 1000 ký tự đều trả HTTP `201`, còn `1001` ký tự trả HTTP `422`. Điểm này đã được ghi nhận tại `UNRESOLVED_DEFECTS.md` để QA/BA đối chiếu lại nếu cần.

## 2. Targeted Code Changes

| File | Scope | Before (`b6e648c`) | After (`5fb5ba6`) |
| --- | --- | --- | --- |
| `src/app/controllers/TourCommentController.php` | `has_more` | `($offset + count($items)) <= $total` | `($offset + count($items)) < $total` |
| `src/app/controllers/TourCommentController.php` | Max length check | `>= TourCommentModel::CONTENT_MAX_LENGTH` | `> TourCommentModel::CONTENT_MAX_LENGTH` |
| `src/public/assets/js/tour-comments.js` | Line 63 | Điều kiện sai biên 0 | `state.total > 0` |

## 3. Developer Verification Evidence

- **Postman CLI Round 1 Regression:** Các assertion cho `/api/tours/{id}/comments` (`has_more`) pass toàn bộ (`29/29` pass — `after_round1_postman_junit.xml`).
- **Node HTTP/DB Verification (`DEV-HTTP-009`):**
  - `POST /api/tours/{id}/comments` dài `1000` ký tự (`CONTENT_MAX_LENGTH`) → HTTP `201` (chấp nhận).
  - `POST /api/tours/{id}/comments` dài `1001` ký tự → HTTP `422` (từ chối).
  - `GET /api/tours/{id}/comments` khi lấy đủ toàn bộ bình luận → `has_more === false`.
- **Log:** `05_Evidence/training/round_01/dev_run_01/selenium/dev_run1_verification_results.json`.

## 4. Regression & Side-Effect Assessment

- Không ảnh hưởng kiểm duyệt bình luận của Admin, cơ chế phân trang nhiều trang (`has_more === true` khi còn dữ liệu), hay kiểm tra nội dung rỗng.
- QA đề nghị retest: tour có 0 bình luận, tour có ít hơn 1 trang bình luận (`has_more === false`), bình luận 500 / 1000 / 1001 ký tự.
