# TRN-DEF-005 — Nhãn thống kê doanh thu theo tháng trên Admin Dashboard bị cắt sai chuỗi (hiển thị 'Tháng -1/2026')

| Thuộc tính | Giá trị |
|---|---|
| **Defect ID** | `TRN-DEF-005` |
| **Classification** | Confirmed legacy-specific defect |
| **Reporter Role** | Independent Senior QA/QC Engineer (LocalTour QA/QC Department Agent) |
| **Discovery Date** | `2026-12-02` |
| **Testing Round** | Round 1 — Initial Legacy Assessment |
| **Application Version / Commit** | `localtour_project_legacy` @ `b6e648c` (`b6e648c2364455c2515c4c5ee6498f82f8b35ea2`) |
| **Environment ID** | `ENV-TRAIN-R1-LOCAL` (Windows 11, PHP 8.4.0, MariaDB 10.4.32 port 3309, `db_localtour_legacy_r1`, `http://127.0.0.1:8088`) |
| **Affected Module / Feature** | Admin Statistics & Reporting — Thống kê doanh thu theo ngày / tháng / năm (/admin?period=month) |
| **Requirement / US / TC / UAT** | Req: `FR-20` · US: `US-20` · TC: `TC-20` · UAT: `UAT-37` |
| **Test Tool & Method** | Selenium Chrome Headless + Source comparison |
| **Severity** | **Medium** |
| **Priority** | **P2** |
| **Reproduction Frequency** | 100% (Always reproducible) |
| **Current Status** | `Open` |

## 1. Preconditions & Test Data
- **Test Account Role:** Admin
- **Preconditions:** Admin đăng nhập tại `/admin/login`.
- **Test Data:** Kỳ thống kê tháng dạng `YYYY-MM` (vd. `2026-11`, `2026-12`)

## 2. Reproduction Steps
1. Truy cập `http://127.0.0.1:8088/admin?period=month`.
2. Quan sát cột kỳ hiển thị trong bảng 'Doanh thu theo ngày thanh toán' / 'Số đơn đặt tour'.

## 3. Observed Facts vs Expected Behavior
- **Expected Behavior (Normative Requirement):** Hiển thị nhãn kỳ đúng định dạng `'Tháng 11/2026'`, `'Tháng 12/2026'`.
- **Actual Behavior (Legacy `b6e648c`):** Hiển thị nhãn sai `'Tháng -1/2026'` (cắt ký tự dấu gạch ngang và chữ số đầu của tháng từ chuỗi `YYYY-MM`).
- **Reference Application Behavior (`LocalTour_Project` `c3859d5`):** Bản tham chiếu dùng `substr($key, 5, 2)` nên hiển thị đúng `'Tháng 11/2026'`, `'Tháng 12/2026'`.

## 4. Business & User Impact
Báo cáo doanh thu theo tháng của quản trị viên hiển thị sai kỳ (kỳ âm `-1`), gây nhầm lẫn nghiêm trọng khi đọc báo cáo tài chính.

## 5. Evidence References
- **Evidence IDs:** `EV-R1-012, EV-R1-016` (chi tiết đường dẫn và SHA-256 xem trong `../EVIDENCE_INDEX.csv`)

## 6. Technical Investigation Notes (Hypothesis — Non-Binding)
- **Suspected Component(s):** `src/app/controllers/AdminDashboardController.php:109`
- **Root-Cause Hypothesis:** Vị trí cắt chuỗi bị lệch từ `substr($key, 5, 2)` sang `substr($key, 4, 2)`.
- **Suggested Investigation Direction:** Sửa `substr($key, 4, 2)` thành `substr($key, 5, 2)` trong `AdminDashboardController.php`.

## 7. Fix Acceptance Conditions & Retest Scope
- **Acceptance Conditions:** Trang `/admin?period=month` hiển thị đúng `'Tháng MM/YYYY'` cho tất cả các tháng 01–12.
- **Required Retest Cases:** `TC-20, UAT-37`
- **Required Regression Scope:** TC-17, TC-18, TC-19 (chế độ xem theo ngày và theo năm)

---

## Xác minh độc lập QA/QC Round 2 (`localtour_project_recovery` @ `5fb5ba6`)

- **Ngày kiểm thử lại:** 2026-12-03
- **Build mục tiêu:** `localtour_project_recovery` commit `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (tag `recovery-run-01`), commit sửa lỗi `bf542ca`
- **Trạng thái Round 1:** `Open`
- **Trạng thái Developer bàn giao:** `Fixed — Retest Pending`
- **Kết luận độc lập QA Round 2:** **`Verified`**
- **Bằng chứng Round 2:** `round2_http_db_qa.log (TC-17/18/19/20 PASS); round2_selenium_retests.log (SEL-DEF-005 PASS); R2_TRN-DEF-005_admin_stats_month_label.png`
- **Nhận xét QA:** Nhãn tháng hiển thị đúng chuẩn, không còn chuỗi "Tháng -0/..." hay "Tháng -1/...".

---

## Đóng hồ sơ — Kiểm định cuối cùng (`FINAL_VERIFICATION`)

- **Ngày kiểm định cuối cùng:** 2026-12-03
- **Build đóng hồ sơ:** `localtour_project_recovery` @ `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (`recovery-run-01`) — không thay đổi sau Developer Repair Run 1 (`DEV_FIX_SUMMARY.json`: `code_changes_made: false`, chấp thuận dừng sớm).
- **Trạng thái cuối cùng:** **`Verified`** (giữ nguyên xác nhận độc lập từ QA Round 2 + kiểm chứng lại Postman `29/29 PASS`, `php -l 182/182`, `tests/automated/run.php 8/8`, và `0` sai khác mã nguồn so với bản chuẩn `LocalTour_Project`).
