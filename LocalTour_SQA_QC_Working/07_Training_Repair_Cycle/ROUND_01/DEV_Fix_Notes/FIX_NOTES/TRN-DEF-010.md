# DEV Fix Note — `TRN-DEF-010`

- **Defect ID:** `TRN-DEF-010`
- **Title:** Tương tác mạng xã hội (`TourSocialController` & `tour-social.js`) sai biên giới hạn chia sẻ/tương tác (`>=` thay vì `>`) và hiển thị số `0` khi lượt thích bằng 0
- **QA Severity / Priority:** Medium / P2
- **Developer Run:** Developer Repair Run 1 (`ROUND_01`)
- **Commit:** `cdc5829` (`fix(TRN-DEF-010): fix TourSocialController boundary check and hide zero like count`)
- **Developer Status:** `Fixed — Retest Pending`

---

## 1. Root Cause Analysis

Hai lỗi biên trong module tương tác xã hội trên `localtour_project_legacy`:
1. `src/app/controllers/TourSocialController.php` (dòng 60): sử dụng toán tử `>=` thay vì `>` cho điều kiện biên, làm lệch trạng thái phản hồi ở ngưỡng biên.
2. `src/public/assets/js/tour-social.js` (dòng 97): điều kiện hiển thị bộ đếm lượt thích kiểm tra `count >= 0` (hiển thị chuỗi `"0"` cạnh biểu tượng thích) thay vì `count > 0` (ẩn số khi bằng 0 như bản tham chiếu `LocalTour_Project`).

## 2. Targeted Code Changes

| File | Line | Before (`b6e648c`) | After (`5fb5ba6`) |
| --- | --- | --- | --- |
| `src/app/controllers/TourSocialController.php` | 60 | Toán tử `>=` | Toán tử `>` |
| `src/public/assets/js/tour-social.js` | 97 | Hiển thị cả khi `count == 0` | `count > 0` (ẩn số khi lượt thích = 0) |

## 3. Developer Verification Evidence

- **Postman CLI Round 1 Regression:** Các assertion liên quan `/api/tours/{id}/like` / social pass toàn bộ (`29/29` pass — `after_round1_postman_junit.xml`).
- **Selenium Headless Chrome (`DEV-SEL-010`):** Mở trang chi tiết tour có 0 lượt thích, xác nhận phần tử đếm lượt thích không hiển thị chữ số `0`.
- **Screenshot sau sửa:** `05_Evidence/training/round_01/dev_run_01/screenshots/AFTER_TRN-DEF-010_social_zero_like_hidden.png`.

## 4. Regression & Side-Effect Assessment

- Khi người dùng bấm thích (từ `0` → `1`), bộ đếm hiển thị `"1"`; khi bỏ thích (từ `1` → `0`), bộ đếm ẩn đi sạch sẽ.
- QA đề nghị retest: luồng thích → bỏ thích trên tour có 0 lượt thích và tour đã có >= 1 lượt thích.
