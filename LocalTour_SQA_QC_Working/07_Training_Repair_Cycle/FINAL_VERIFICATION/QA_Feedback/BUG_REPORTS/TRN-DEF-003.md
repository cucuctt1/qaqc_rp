# TRN-DEF-003 — Tính năng So sánh tour bị giới hạn tối đa 2 tour thay vì 3 tour trên cả API và giao diện

| Thuộc tính | Giá trị |
|---|---|
| **Defect ID** | `TRN-DEF-003` |
| **Classification** | Confirmed legacy-specific defect |
| **Reporter Role** | Independent Senior QA/QC Engineer (LocalTour QA/QC Department Agent) |
| **Discovery Date** | `2026-12-02` |
| **Testing Round** | Round 1 — Initial Legacy Assessment |
| **Application Version / Commit** | `localtour_project_legacy` @ `b6e648c` (`b6e648c2364455c2515c4c5ee6498f82f8b35ea2`) |
| **Environment ID** | `ENV-TRAIN-R1-LOCAL` (Windows 11, PHP 8.4.0, MariaDB 10.4.32 port 3309, `db_localtour_legacy_r1`, `http://127.0.0.1:8088`) |
| **Affected Module / Feature** | Tour Comparison — Chọn và so sánh 2–3 tour cạnh nhau |
| **Requirement / US / TC / UAT** | Req: `FR-15` · US: `US-04` · TC: `TC-04` · UAT: `UAT-05` |
| **Test Tool & Method** | Selenium WebDriver (TC-04) + Postman CLI (API-06) |
| **Severity** | **High** |
| **Priority** | **P1** |
| **Reproduction Frequency** | 100% (Always reproducible) |
| **Current Status** | `Open` |

## 1. Preconditions & Test Data
- **Test Account Role:** Guest / Customer
- **Preconditions:** Truy cập danh sách `/tours` (29 tour đang hiển thị) trên Legacy 127.0.0.1:8088.
- **Test Data:** 3 mã tour hợp lệ: c0000000-...-0001, c0000000-...-0002, c0000000-...-0003

## 2. Reproduction Steps
1. Mở `/tours` bằng Chrome.
2. Lần lượt bấm nút 'Thêm vào so sánh' trên 3 thẻ tour đầu tiên.
3. Gọi `GET /api/compare?ids=tour_1,tour_2,tour_3`.

## 3. Observed Facts vs Expected Behavior
- **Expected Behavior (Normative Requirement):** Cho phép chọn tối đa 3 tour (`3/3 tour`), chỉ chặn khi thêm tour thứ 4; `/api/compare` trả HTTP 200 với đầy đủ 3 tour.
- **Actual Behavior (Legacy `b6e648c`):** Khi bấm tour thứ 3 trên UI, hệ thống báo lỗi giới hạn và giữ danh sách ở 2 tour (Selenium TC-04 FAIL: `expected 3, actual 2`). Gọi `/api/compare` với 3 ID trả HTTP 422 'Chỉ so sánh tối đa 3 tour.' (Postman API-06 FAIL).
- **Reference Application Behavior (`LocalTour_Project` `c3859d5`):** Trên bản tham chiếu (8090), Postman API-06 trả HTTP 200 với 3 tour và UI cho chọn đủ 3 tour trước khi chặn tour thứ 4.

## 4. Business & User Impact
Chặn trực tiếp luồng Must UAT-05 / TC-04; người dùng không thể so sánh 3 tour như đặc tả SRS FR-15.

## 5. Evidence References
- **Evidence IDs:** `EV-R1-007, EV-R1-008, EV-R1-011, EV-R1-012, EV-R1-015` (chi tiết đường dẫn và SHA-256 xem trong `../EVIDENCE_INDEX.csv`)

## 6. Technical Investigation Notes (Hypothesis — Non-Binding)
- **Suspected Component(s):** `src/app/controllers/CompareController.php:63; src/public/assets/js/compare.js:114`
- **Root-Cause Hypothesis:** `CompareController.php` dùng `count($ids) >= CompareModel::MAX_TOURS` thay vì `>` và `compare.js` dùng `items.length >= MAX - 1` thay vì `>= MAX`.
- **Suggested Investigation Direction:** Sửa điều kiện trong `CompareController.php` thành `count($ids) > CompareModel::MAX_TOURS` và trong `compare.js` thành `items.length >= MAX`.

## 7. Fix Acceptance Conditions & Retest Scope
- **Acceptance Conditions:** Chọn 3 tour thành công trên UI (`3/3 tour`), chọn tour thứ 4 bị chặn; `/api/compare` với 3 ID trả HTTP 200, với 4 ID trả HTTP 422.
- **Required Retest Cases:** `TC-04, UAT-05, API-06, API-07`
- **Required Regression Scope:** TC-01, TC-03 (tải lại trang giữ danh sách so sánh)

---

## Xác minh độc lập QA/QC Round 2 (`localtour_project_recovery` @ `5fb5ba6`)

- **Ngày kiểm thử lại:** 2026-12-03
- **Build mục tiêu:** `localtour_project_recovery` commit `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (tag `recovery-run-01`), commit sửa lỗi `539dfdb`
- **Trạng thái Round 1:** `Open`
- **Trạng thái Developer bàn giao:** `Fixed — Retest Pending`
- **Kết luận độc lập QA Round 2:** **`Verified`**
- **Bằng chứng Round 2:** `regression_recovery.junit.xml (29/29 PASS); round2_selenium_retests.log (SEL-DEF-003 PASS: 3/3); R2_TRN-DEF-003_compare_3_of_3.png`
- **Nhận xét QA:** API Compare và UI cho phép chọn và so sánh đủ 3 tour.

---

## Đóng hồ sơ — Kiểm định cuối cùng (`FINAL_VERIFICATION`)

- **Ngày kiểm định cuối cùng:** 2026-12-03
- **Build đóng hồ sơ:** `localtour_project_recovery` @ `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (`recovery-run-01`) — không thay đổi sau Developer Repair Run 1 (`DEV_FIX_SUMMARY.json`: `code_changes_made: false`, chấp thuận dừng sớm).
- **Trạng thái cuối cùng:** **`Verified`** (giữ nguyên xác nhận độc lập từ QA Round 2 + kiểm chứng lại Postman `29/29 PASS`, `php -l 182/182`, `tests/automated/run.php 8/8`, và `0` sai khác mã nguồn so với bản chuẩn `LocalTour_Project`).
