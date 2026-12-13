# TRN-DEF-006 — Thông số vận hành (commission_percent) từ chối giá trị biên hợp lệ 100%

| Thuộc tính | Giá trị |
|---|---|
| **Defect ID** | `TRN-DEF-006` |
| **Classification** | Confirmed legacy-specific defect |
| **Reporter Role** | Independent Senior QA/QC Engineer (LocalTour QA/QC Department Agent) |
| **Discovery Date** | `2026-12-02` |
| **Testing Round** | Round 1 — Initial Legacy Assessment |
| **Application Version / Commit** | `localtour_project_legacy` @ `b6e648c` (`b6e648c2364455c2515c4c5ee6498f82f8b35ea2`) |
| **Environment ID** | `ENV-TRAIN-R1-LOCAL` (Windows 11, PHP 8.4.0, MariaDB 10.4.32 port 3309, `db_localtour_legacy_r1`, `http://127.0.0.1:8088`) |
| **Affected Module / Feature** | Admin Operating Settings — Cập nhật tỷ lệ phí dịch vụ (/admin/settings) |
| **Requirement / US / TC / UAT** | Req: `FR-29` · US: `US-29` · TC: `TC-29` · UAT: `UAT-48` |
| **Test Tool & Method** | Source comparison & boundary inspection |
| **Severity** | **Medium** |
| **Priority** | **P2** |
| **Reproduction Frequency** | 100% (Always reproducible) |
| **Current Status** | `Open` |

## 1. Preconditions & Test Data
- **Test Account Role:** Admin
- **Preconditions:** Admin đăng nhập và mở `/admin/settings`.
- **Test Data:** commission_percent = 100 (giá trị biên trên trong khoảng 0–100)

## 2. Reproduction Steps
1. Mở `/admin/settings`.
2. Nhập `commission_percent = 100` và bấm lưu thay đổi.

## 3. Observed Facts vs Expected Behavior
- **Expected Behavior (Normative Requirement):** Chấp nhận giá trị biên trên `100` (theo đặc tả `0` đến `100`, tối đa 2 chữ số thập phân) và từ chối `> 100` (vd. `100.01`).
- **Actual Behavior (Legacy `b6e648c`):** Hệ thống từ chối giá trị `100` do điều kiện kiểm tra dùng `< 100` thay vì `<= 100`.
- **Reference Application Behavior (`LocalTour_Project` `c3859d5`):** Bản tham chiếu kiểm tra `(float) str_replace(',', '.', $value) <= 100`, chấp nhận biên `100`.

## 4. Business & User Impact
Sai lệch validation giá trị biên trên của thông số vận hành so với tài liệu đặc tả và chú thích ngay trên mã nguồn.

## 5. Evidence References
- **Evidence IDs:** `EV-R1-009` (chi tiết đường dẫn và SHA-256 xem trong `../EVIDENCE_INDEX.csv`)

## 6. Technical Investigation Notes (Hypothesis — Non-Binding)
- **Suspected Component(s):** `src/app/controllers/AdminSettingController.php:88`
- **Root-Cause Hypothesis:** Toán tử `<= 100` bị đổi thành `< 100`.
- **Suggested Investigation Direction:** Sửa `< 100` thành `<= 100` tại `AdminSettingController.php:88`.

## 7. Fix Acceptance Conditions & Retest Scope
- **Acceptance Conditions:** `commission_percent = 0` và `commission_percent = 100` đều lưu thành công; `-1` và `100.01` bị từ chối.
- **Required Retest Cases:** `TC-29, UAT-48`
- **Required Regression Scope:** TC-29 (audit log thông số vận hành)

---

## Xác minh độc lập QA/QC Round 2 (`localtour_project_recovery` @ `5fb5ba6`)

- **Ngày kiểm thử lại:** 2026-12-03
- **Build mục tiêu:** `localtour_project_recovery` commit `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (tag `recovery-run-01`), commit sửa lỗi `3a79a73`
- **Trạng thái Round 1:** `Open`
- **Trạng thái Developer bàn giao:** `Fixed — Retest Pending`
- **Kết luận độc lập QA Round 2:** **`Verified`**
- **Bằng chứng Round 2:** `round2_http_db_qa.log (TC-29 PASS); round2_boundary_retests.log (ok 2 PASS: 100 -> 303 saved, 100.01 -> 422)`
- **Nhận xét QA:** Biên 100% được chấp nhận và lưu DB; giá trị 100.01 bị từ chối HTTP 422; đã khôi phục cấu hình gốc sau test.

---

## Đóng hồ sơ — Kiểm định cuối cùng (`FINAL_VERIFICATION`)

- **Ngày kiểm định cuối cùng:** 2026-12-03
- **Build đóng hồ sơ:** `localtour_project_recovery` @ `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (`recovery-run-01`) — không thay đổi sau Developer Repair Run 1 (`DEV_FIX_SUMMARY.json`: `code_changes_made: false`, chấp thuận dừng sớm).
- **Trạng thái cuối cùng:** **`Verified`** (giữ nguyên xác nhận độc lập từ QA Round 2 + kiểm chứng lại Postman `29/29 PASS`, `php -l 182/182`, `tests/automated/run.php 8/8`, và `0` sai khác mã nguồn so với bản chuẩn `LocalTour_Project`).
