# TRN-DEF-010 — API trạng thái tương tác (/api/social/tours) từ chối đúng 60 ID và UI hiển thị số '0' trên nút Thích khi tour chưa có lượt thích

| Thuộc tính | Giá trị |
|---|---|
| **Defect ID** | `TRN-DEF-010` |
| **Classification** | Confirmed legacy-specific defect |
| **Reporter Role** | Independent Senior QA/QC Engineer (LocalTour QA/QC Department Agent) |
| **Discovery Date** | `2026-12-02` |
| **Testing Round** | Round 1 — Initial Legacy Assessment |
| **Application Version / Commit** | `localtour_project_legacy` @ `b6e648c` (`b6e648c2364455c2515c4c5ee6498f82f8b35ea2`) |
| **Environment ID** | `ENV-TRAIN-R1-LOCAL` (Windows 11, PHP 8.4.0, MariaDB 10.4.32 port 3309, `db_localtour_legacy_r1`, `http://127.0.0.1:8088`) |
| **Affected Module / Feature** | Tour Social Interactions — Lấy trạng thái Thích/Lưu hàng loạt và hiển thị nhãn nút Thích |
| **Requirement / US / TC / UAT** | Req: `FR-31` · US: `US-31` · TC: `TC-31` · UAT: `UAT-55` |
| **Test Tool & Method** | Postman CLI (API-12) + Source comparison |
| **Severity** | **Low** |
| **Priority** | **P3** |
| **Reproduction Frequency** | 100% (Always reproducible) |
| **Current Status** | `Open` |

## 1. Preconditions & Test Data
- **Test Account Role:** Guest / Customer
- **Preconditions:** Ứng dụng Legacy chạy trên 127.0.0.1:8088.
- **Test Data:** 60 UUID hợp lệ gửi tới `GET /api/social/tours?ids=...`; tour có `like_count = 0`

## 2. Reproduction Steps
1. Gọi `GET /api/social/tours?ids=<60 UUID hợp lệ>`.
2. Kiểm tra hiển thị nút Thích trên thẻ tour / trang chi tiết có 0 lượt thích.

## 3. Observed Facts vs Expected Behavior
- **Expected Behavior (Normative Requirement):** API chấp nhận tối đa đúng `MAX_IDS` = 60 tour (HTTP 200); nút Thích ẩn số đếm khi `count == 0`.
- **Actual Behavior (Legacy `b6e648c`):** API trả HTTP 400 'Mỗi lần chỉ lấy được tối đa 60 tour.' khi gửi đúng 60 ID (Postman API-12 FAIL). `tour-social.js` dùng `count >= 0` nên hiển thị thêm `· 0` khi tour chưa có lượt thích.
- **Reference Application Behavior (`LocalTour_Project` `c3859d5`):** Bản tham chiếu (8090) PASS Postman API-12 (HTTP 200 với 60 ID) và chỉ hiển thị số khi `count > 0`.

## 4. Business & User Impact
Sai hợp đồng biên API (`MAX_IDS = 60`) và hiển thị giao diện thừa số `0`.

## 5. Evidence References
- **Evidence IDs:** `EV-R1-007, EV-R1-008, EV-R1-012, EV-R1-018` (chi tiết đường dẫn và SHA-256 xem trong `../EVIDENCE_INDEX.csv`)

## 6. Technical Investigation Notes (Hypothesis — Non-Binding)
- **Suspected Component(s):** `src/app/controllers/TourSocialController.php:60; src/public/assets/js/tour-social.js:97`
- **Root-Cause Hypothesis:** Toán tử `>` bị đổi thành `>=` ở `TourSocialController.php:60` và `count > 0` bị đổi thành `count >= 0` ở `tour-social.js:97`.
- **Suggested Investigation Direction:** Đổi `>=` thành `>` trong `TourSocialController.php:60` và `count > 0` trong `tour-social.js:97`.

## 7. Fix Acceptance Conditions & Retest Scope
- **Acceptance Conditions:** Postman API-12 PASS (60 ID -> 200, 61 ID -> 400); nút Thích không hiển thị số `0` khi lượt thích bằng 0.
- **Required Retest Cases:** `TC-31, API-12`
- **Required Regression Scope:** TC-32 (lưu tour)

---

## Xác minh độc lập QA/QC Round 2 (`localtour_project_recovery` @ `5fb5ba6`)

- **Ngày kiểm thử lại:** 2026-12-03
- **Build mục tiêu:** `localtour_project_recovery` commit `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (tag `recovery-run-01`), commit sửa lỗi `cdc5829`
- **Trạng thái Round 1:** `Open`
- **Trạng thái Developer bàn giao:** `Fixed — Retest Pending`
- **Kết luận độc lập QA Round 2:** **`Verified`**
- **Bằng chứng Round 2:** `regression_recovery.junit.xml (29/29 PASS); round2_boundary_retests.log (ok 5 PASS: 60->200, 61->400); round2_selenium_retests.log (SEL-DEF-010 PASS); R2_TRN-DEF-010_social_zero_like_hidden.png`
- **Nhận xét QA:** API nhận đúng 60 ID (200), từ chối 61 ID (400); UI ẩn hoàn toàn số 0 lượt thích.

---

## Đóng hồ sơ — Kiểm định cuối cùng (`FINAL_VERIFICATION`)

- **Ngày kiểm định cuối cùng:** 2026-12-03
- **Build đóng hồ sơ:** `localtour_project_recovery` @ `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (`recovery-run-01`) — không thay đổi sau Developer Repair Run 1 (`DEV_FIX_SUMMARY.json`: `code_changes_made: false`, chấp thuận dừng sớm).
- **Trạng thái cuối cùng:** **`Verified`** (giữ nguyên xác nhận độc lập từ QA Round 2 + kiểm chứng lại Postman `29/29 PASS`, `php -l 182/182`, `tests/automated/run.php 8/8`, và `0` sai khác mã nguồn so với bản chuẩn `LocalTour_Project`).
