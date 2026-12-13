# TRN-DEF-007 — Lỗi biên tìm kiếm/lọc giá và hiển thị bộ lọc nâng cao trên danh sách tour (từ khóa 100 ký tự, giá min=max, sai badge đón khách, sai định dạng ngày MM/DD/YYYY)

| Thuộc tính | Giá trị |
|---|---|
| **Defect ID** | `TRN-DEF-007` |
| **Classification** | Confirmed legacy-specific defect |
| **Reporter Role** | Independent Senior QA/QC Engineer (LocalTour QA/QC Department Agent) |
| **Discovery Date** | `2026-12-02` |
| **Testing Round** | Round 1 — Initial Legacy Assessment |
| **Application Version / Commit** | `localtour_project_legacy` @ `b6e648c` (`b6e648c2364455c2515c4c5ee6498f82f8b35ea2`) |
| **Environment ID** | `ENV-TRAIN-R1-LOCAL` (Windows 11, PHP 8.4.0, MariaDB 10.4.32 port 3309, `db_localtour_legacy_r1`, `http://127.0.0.1:8088`) |
| **Affected Module / Feature** | Tour Discovery & Filtering — Tìm kiếm, lọc nâng cao theo giá/ngày/đón khách sạn (/tours & /api/tours) |
| **Requirement / US / TC / UAT** | Req: `FR-01, FR-06` · US: `US-03` · TC: `TC-03, TC-30` · UAT: `UAT-03, UAT-55` |
| **Test Tool & Method** | Postman CLI (API-02, API-04) + Selenium Chrome Headless |
| **Severity** | **Medium** |
| **Priority** | **P2** |
| **Reproduction Frequency** | 100% (Always reproducible) |
| **Current Status** | `Open` |

## 1. Preconditions & Test Data
- **Test Account Role:** Guest / Customer
- **Preconditions:** Truy cập `/tours` hoặc `/api/tours` trên Legacy 127.0.0.1:8088.
- **Test Data:** q = chuỗi 100 ký tự; price_min=650000&price_max=650000; date=2026-12-25&hotel_pickup=1

## 2. Reproduction Steps
1. Gọi `GET /api/tours?q=<100 ký tự>`.
2. Gọi `GET /api/tours?price_min=650000&price_max=650000`.
3. Mở `/tours?date=2026-12-25&hotel_pickup=1` bằng Chrome và quan sát chip ngày + badge số lượng bộ lọc nâng cao.

## 3. Observed Facts vs Expected Behavior
- **Expected Behavior (Normative Requirement):** (1) Từ khóa 100 ký tự trả HTTP 200; (2) `price_min == price_max` trả HTTP 200; (3) Chip ngày hiển thị `25/12/2026` (DD/MM/YYYY); (4) Badge bộ lọc nâng cao hiển thị `1` khi bật `hotel_pickup=1`.
- **Actual Behavior (Legacy `b6e648c`):** (1) 100 ký tự bị trả HTTP 400 (Postman API-02 FAIL); (2) `price_min == price_max` bị trả HTTP 422 và UI tự xóa bộ lọc giá (Postman API-04 FAIL); (3) Chip ngày hiển thị `12/25/2026` (MM/DD/YYYY); (4) Badge bộ lọc rỗng `''` dù `hotel_pickup=1` đang bật (Selenium SEL-DEF-007 FAIL).
- **Reference Application Behavior (`LocalTour_Project` `c3859d5`):** Trên bản tham chiếu (8090), API-02 và API-04 đều trả HTTP 200 PASS; UI định dạng ngày `25/12/2026` và đếm đủ `hotelPickup` trong badge.

## 4. Business & User Impact
Gây khó chịu và sai ngữ cảnh địa phương Việt Nam (ngày tháng đảo lộn), không lọc được mức giá chính xác và đếm sai số bộ lọc đang kích hoạt.

## 5. Evidence References
- **Evidence IDs:** `EV-R1-007, EV-R1-008, EV-R1-012, EV-R1-017` (chi tiết đường dẫn và SHA-256 xem trong `../EVIDENCE_INDEX.csv`)

## 6. Technical Investigation Notes (Hypothesis — Non-Binding)
- **Suspected Component(s):** `src/app/controllers/TourListController.php:64,129; src/public/assets/js/tour-list.js:141,158-167`
- **Root-Cause Hypothesis:** Toán tử `>` bị đổi thành `>=` ở keyword/price_min; `tour-list.js` bỏ `+ (state.hotelPickup ? 1 : 0)` và đảo `match[2]`/`match[3]` trong `formatDay`.
- **Suggested Investigation Direction:** Sửa 2 điều kiện biên trong `TourListController.php` (`>`), sửa `tour-list.js` (`>`, cộng `hotelPickup`, và `match[3] + '/' + match[2] + '/' + match[1]`).

## 7. Fix Acceptance Conditions & Retest Scope
- **Acceptance Conditions:** Postman API-02 và API-04 PASS; `/tours?date=2026-12-25&hotel_pickup=1` hiển thị `25/12/2026` và badge `1`.
- **Required Retest Cases:** `TC-03, TC-30, API-02, API-04, SEL-DEF-007`
- **Required Regression Scope:** TC-01, TC-04 (xóa bộ lọc, sắp xếp giá)

---

## Xác minh độc lập QA/QC Round 2 (`localtour_project_recovery` @ `5fb5ba6`)

- **Ngày kiểm thử lại:** 2026-12-03
- **Build mục tiêu:** `localtour_project_recovery` commit `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (tag `recovery-run-01`), commit sửa lỗi `47b6a6a`
- **Trạng thái Round 1:** `Open`
- **Trạng thái Developer bàn giao:** `Fixed — Retest Pending`
- **Kết luận độc lập QA Round 2:** **`Verified`**
- **Bằng chứng Round 2:** `regression_recovery.junit.xml (29/29 PASS); round2_http_db_qa.log (TC-30 PASS); round2_selenium_retests.log (SEL-DEF-007 PASS: 25/12/2026 & badge=1); R2_TRN-DEF-007_tour_list_date_and_badge.png`
- **Nhận xét QA:** Cả 4 biểu hiện lỗi (keyword 100 ký tự, price_min==price_max, badge hotel_pickup=1, format ngày DD/MM/YYYY) đều đã khắc phục.

---

## Đóng hồ sơ — Kiểm định cuối cùng (`FINAL_VERIFICATION`)

- **Ngày kiểm định cuối cùng:** 2026-12-03
- **Build đóng hồ sơ:** `localtour_project_recovery` @ `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (`recovery-run-01`) — không thay đổi sau Developer Repair Run 1 (`DEV_FIX_SUMMARY.json`: `code_changes_made: false`, chấp thuận dừng sớm).
- **Trạng thái cuối cùng:** **`Verified`** (giữ nguyên xác nhận độc lập từ QA Round 2 + kiểm chứng lại Postman `29/29 PASS`, `php -l 182/182`, `tests/automated/run.php 8/8`, và `0` sai khác mã nguồn so với bản chuẩn `LocalTour_Project`).
