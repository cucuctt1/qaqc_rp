# DEV Fix Note — `TRN-DEF-005`

- **Defect ID:** `TRN-DEF-005`
- **Title:** Nhãn tháng trên biểu đồ báo cáo doanh thu Admin hiển thị sai (`T02` thay vì `T06`...) do cắt chuỗi `substr($key, 4, 2)`
- **QA Severity / Priority:** Medium / P2
- **Developer Run:** Developer Repair Run 1 (`ROUND_01`)
- **Commit:** `bf542ca` (`fix(TRN-DEF-005): restore substr($key, 5, 2) for Admin revenue chart month labels`)
- **Developer Status:** `Fixed — Retest Pending`

---

## 1. Root Cause Analysis

- Trong `src/app/controllers/AdminDashboardController.php` (dòng 109), mỗi khóa tháng `$key` có định dạng `YYYY-MM` (ví dụ `2026-12`: chỉ số `0..3` là năm, chỉ số `4` là ký tự `-`, chỉ số `5..6` là tháng 2 chữ số).
- Bản `localtour_project_legacy` dùng `substr($key, 4, 2)` thay vì `substr($key, 5, 2)`, dẫn đến trích xuất chuỗi `"-1"` (với `2026-12`) hoặc `"-0"` (với `2026-06`), làm trục ngang biểu đồ hiển thị `T-1`, `T-0` thay vì `T12`, `T06`.
- Đối chiếu tham chiếu tại `LocalTour_Project/src/app/controllers/AdminDashboardController.php`: dùng `substr($key, 5, 2)`.

## 2. Targeted Code Changes

| File | Line | Before (`b6e648c`) | After (`5fb5ba6`) |
| --- | --- | --- | --- |
| `src/app/controllers/AdminDashboardController.php` | 109 | `'label' => 'T' . substr($key, 4, 2),` | `'label' => 'T' . substr($key, 5, 2),` |

## 3. Developer Verification Evidence

- **PHP Syntax Lint:** `182/182` file pass (`05_Evidence/training/round_01/dev_run_01/php/after_php_lint.log`).
- **Selenium Headless Chrome (`DEV-SEL-005`):** Đăng nhập tài khoản Admin (`admin@localtour.test`), mở `/admin/stats` (hoặc `/admin`), xác nhận nhãn trục biểu đồ doanh thu hiển thị đúng định dạng `T01`..`T12` (không có `T-0` hay `T-1`).
- **Screenshot sau sửa:** `05_Evidence/training/round_01/dev_run_01/screenshots/AFTER_TRN-DEF-005_admin_stats_month_label.png`.

## 4. Regression & Side-Effect Assessment

- Chỉ tác động nhãn hiển thị `label` của mảng dữ liệu biểu đồ trong `AdminDashboardController`; không thay đổi câu truy vấn doanh thu hay số liệu tổng hợp.
- QA đề nghị retest: kiểm tra `/admin/stats` với bộ lọc nhiều khoảng thời gian (6 tháng, 12 tháng, giao năm).
