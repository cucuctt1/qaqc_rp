# TRN-DEF-002 — Lỗi lệch biên 1 đơn vị (off-by-one) ở kiểm tra sức chứa lịch khởi hành và giới hạn số khách đặt tour

| Thuộc tính | Giá trị |
|---|---|
| **Defect ID** | `TRN-DEF-002` |
| **Classification** | Confirmed legacy-specific defect |
| **Reporter Role** | Independent Senior QA/QC Engineer (LocalTour QA/QC Department Agent) |
| **Discovery Date** | `2026-12-02` |
| **Testing Round** | Round 1 — Initial Legacy Assessment |
| **Application Version / Commit** | `localtour_project_legacy` @ `b6e648c` (`b6e648c2364455c2515c4c5ee6498f82f8b35ea2`) |
| **Environment ID** | `ENV-TRAIN-R1-LOCAL` (Windows 11, PHP 8.4.0, MariaDB 10.4.32 port 3309, `db_localtour_legacy_r1`, `http://127.0.0.1:8088`) |
| **Affected Module / Feature** | Schedule Availability & Booking — Kiểm tra chỗ còn lại (/api/schedules/{id}/availability) và chọn số khách tối đa trên UI/Server |
| **Requirement / US / TC / UAT** | Req: `FR-05` · US: `US-08` · TC: `TC-08` · UAT: `UAT-17` |
| **Test Tool & Method** | Postman CLI (API-10) + Selenium Chrome Headless |
| **Severity** | **High** |
| **Priority** | **P1** |
| **Reproduction Frequency** | 100% (Always reproducible) |
| **Current Status** | `Open` |

## 1. Preconditions & Test Data
- **Test Account Role:** Guest / Customer
- **Preconditions:** Lịch khởi hành có trạng thái `bookable = true` và `remaining >= 2`.
- **Test Data:** Lịch khởi hành Tour 1 còn `remaining` chỗ (vd. remaining=8 hoặc remaining=2), gửi `people=remaining`

## 2. Reproduction Steps
1. Gọi `GET /api/schedules/{schedule_id}/availability?people={remaining}` trên Legacy (127.0.0.1:8088).
2. Mở trang chi tiết Tour 1 trên trình duyệt, chọn lịch có `remaining` chỗ (<= max_group) và bấm nút `+` tăng số khách tới `remaining`.
3. Thử gửi đơn với đúng `PASSENGERS_MAX` (20) hành khách.

## 3. Observed Facts vs Expected Behavior
- **Expected Behavior (Normative Requirement):** API trả `enough = true` khi `people == remaining` (và `<= max_group`). Nút `+` trên trang chi tiết và trang đặt tour cho phép chọn đủ `remaining` khách. Server chấp nhận đúng `PASSENGERS_MAX` hành khách.
- **Actual Behavior (Legacy `b6e648c`):** API trả `enough = false` khi `people == remaining` (Postman API-10 FAIL). Trên UI (`tour-detail.js`, `booking.js`), nút `+` bị vô hiệu hóa ở `remaining - 1` khách. Phía server (`BookingController.php`), điều kiện `count($entries) >= BookingModel::PASSENGERS_MAX` từ chối đơn đúng 20 khách.
- **Reference Application Behavior (`LocalTour_Project` `c3859d5`):** Trên bản tham chiếu (8090), Postman API-10 PASS (`enough = true`), UI cho chọn đủ `remaining` khách, server chỉ từ chối khi `> PASSENGERS_MAX`.

## 4. Business & User Impact
Khách hàng không bao giờ đặt được chỗ cuối cùng của lịch khởi hành (vd. lịch sức chứa 2 không thể đặt 2 khách), vi phạm trực tiếp UAT-17 / TC-08 và làm lãng phí sức chứa của đơn vị tổ chức.

## 5. Evidence References
- **Evidence IDs:** `EV-R1-007, EV-R1-008, EV-R1-012, EV-R1-014` (chi tiết đường dẫn và SHA-256 xem trong `../EVIDENCE_INDEX.csv`)

## 6. Technical Investigation Notes (Hypothesis — Non-Binding)
- **Suspected Component(s):** `src/app/controllers/ScheduleController.php:69; src/app/controllers/BookingController.php:250; src/public/assets/js/tour-detail.js:174; src/public/assets/js/booking.js:127`
- **Root-Cause Hypothesis:** Các phép so sánh biên bị đổi từ `<=` thành `<` (`$people < $remaining`), `>` thành `>=` (`count($entries) >= PASSENGERS_MAX`), và trừ thừa 1 (`max - 1`, `Math.min(maxGroup, remaining) - 1`).
- **Suggested Investigation Direction:** Khôi phục toàn bộ 4 điều kiện biên về chuẩn inclusive (`<= remaining`, `> PASSENGERS_MAX`, không trừ 1 ở `tour-detail.js` và `booking.js`).

## 7. Fix Acceptance Conditions & Retest Scope
- **Acceptance Conditions:** Postman API-10 PASS (`enough=true` khi `people == remaining`); UI cho chọn đủ `remaining` khách (kể cả lịch còn 2 chỗ); đơn 20 khách hợp lệ được chấp nhận và đơn 21 khách bị từ chối.
- **Required Retest Cases:** `TC-08, UAT-17, API-10`
- **Required Regression Scope:** TC-05, TC-06, kiểm thử tranh chấp chỗ đồng thời trên 2 worker

---

## Xác minh độc lập QA/QC Round 2 (`localtour_project_recovery` @ `5fb5ba6`)

- **Ngày kiểm thử lại:** 2026-12-03
- **Build mục tiêu:** `localtour_project_recovery` commit `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (tag `recovery-run-01`), commit sửa lỗi `5c05489`
- **Trạng thái Round 1:** `Open`
- **Trạng thái Developer bàn giao:** `Fixed — Retest Pending`
- **Kết luận độc lập QA Round 2:** **`Verified`**
- **Bằng chứng Round 2:** `round2_http_db_qa.log (TC-08 PASS: exact capacity=201, over=409, last-seat race=[409,201]); regression_recovery.junit.xml (29/29 PASS)`
- **Nhận xét QA:** Đặt đúng toàn bộ chỗ còn lại thành công (201), vượt 1 chỗ bị từ chối (409), và 2 worker tranh ghế cuối chỉ 1 đơn thành công.

---

## Đóng hồ sơ — Kiểm định cuối cùng (`FINAL_VERIFICATION`)

- **Ngày kiểm định cuối cùng:** 2026-12-03
- **Build đóng hồ sơ:** `localtour_project_recovery` @ `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (`recovery-run-01`) — không thay đổi sau Developer Repair Run 1 (`DEV_FIX_SUMMARY.json`: `code_changes_made: false`, chấp thuận dừng sớm).
- **Trạng thái cuối cùng:** **`Verified`** (giữ nguyên xác nhận độc lập từ QA Round 2 + kiểm chứng lại Postman `29/29 PASS`, `php -l 182/182`, `tests/automated/run.php 8/8`, và `0` sai khác mã nguồn so với bản chuẩn `LocalTour_Project`).
