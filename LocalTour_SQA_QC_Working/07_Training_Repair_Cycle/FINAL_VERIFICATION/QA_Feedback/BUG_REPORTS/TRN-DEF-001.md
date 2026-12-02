# TRN-DEF-001 — Phụ thu tính theo khách (per-person add-on) bị tính thành 1 lần thay vì nhân theo số khách

| Thuộc tính | Giá trị |
|---|---|
| **Defect ID** | `TRN-DEF-001` |
| **Classification** | Confirmed legacy-specific defect |
| **Reporter Role** | Independent Senior QA/QC Engineer (LocalTour QA/QC Department Agent) |
| **Discovery Date** | `2026-12-02` |
| **Testing Round** | Round 1 — Initial Legacy Assessment |
| **Application Version / Commit** | `localtour_project_legacy` @ `b6e648c` (`b6e648c2364455c2515c4c5ee6498f82f8b35ea2`) |
| **Environment ID** | `ENV-TRAIN-R1-LOCAL` (Windows 11, PHP 8.4.0, MariaDB 10.4.32 port 3309, `db_localtour_legacy_r1`, `http://127.0.0.1:8088`) |
| **Affected Module / Feature** | Booking & Pricing — Tính giá phụ thu / tùy chọn theo khách khi đặt tour |
| **Requirement / US / TC / UAT** | Req: `FR-04` · US: `US-05` · TC: `TC-05` · UAT: `UAT-09` |
| **Test Tool & Method** | Selenium Chrome Headless + Source comparison |
| **Severity** | **High** |
| **Priority** | **P1** |
| **Reproduction Frequency** | 100% (Always reproducible) |
| **Current Status** | `Open` |

## 1. Preconditions & Test Data
- **Test Account Role:** Customer
- **Preconditions:** Khách hàng đăng nhập trên bản Legacy (127.0.0.1:8088), mở trang đặt Tour 1 với 2 vé người lớn.
- **Test Data:** Tour 1 (Hà Nội qua những món ăn phố cổ), 2 người lớn, tùy chọn 'Thêm phần chè cuối tour' (35.000đ / người)

## 2. Reproduction Steps
1. Đăng nhập bằng tài khoản khách hàng hợp lệ trên http://127.0.0.1:8088.
2. Mở trang đặt tour của Tour 1 (c0000000-0000-4000-8000-000000000001) với 2 khách người lớn.
3. Tích chọn tùy chọn theo khách 'Thêm phần chè cuối tour' (35.000đ / người).
4. Quan sát phần tóm tắt giá hiển thị trên giao diện và dữ liệu gửi lên máy chủ.

## 3. Observed Facts vs Expected Behavior
- **Expected Behavior (Normative Requirement):** Tùy chọn theo người (đơn vị 'người' / 'khách' không phân biệt hoa thường) phải nhân với tổng số khách (2 × 35.000đ = 70.000đ; với 3 khách là 105.000đ). Tổng tiền = tiền vé + (đơn giá × số khách).
- **Actual Behavior (Legacy `b6e648c`):** Giao diện booking.js cố định `quantity = 1` nên chỉ cộng 35.000đ cho 2 khách thay vì 70.000đ. Phía server (`BookingController.php`) kiểm tra `in_array($unit, self::PER_PERSON_UNITS, true)` không chuẩn hóa chữ thường (`mb_strtolower`), gây sai lệch nếu đơn vị có ký tự in hoa.
- **Reference Application Behavior (`LocalTour_Project` `c3859d5`):** Trên bản tham chiếu `LocalTour_Project`, `BookingController.php` dùng `mb_strtolower($unit)` và `booking.js` tính `quantity = $box.attr('data-per-person') === '1' ? guests : 1`, hiển thị và tính đúng 70.000đ cho 2 khách.

## 4. Business & User Impact
Sai lệch doanh thu trực tiếp (thu thiếu tiền tùy chọn theo khách), gây bất nhất giữa giá hiển thị và giá kỳ vọng của khách hàng/đơn vị tổ chức.

## 5. Evidence References
- **Evidence IDs:** `EV-R1-012, EV-R1-013` (chi tiết đường dẫn và SHA-256 xem trong `../EVIDENCE_INDEX.csv`)

## 6. Technical Investigation Notes (Hypothesis — Non-Binding)
- **Suspected Component(s):** `src/app/controllers/BookingController.php:360; src/public/assets/js/booking.js:150`
- **Root-Cause Hypothesis:** Đã bị bỏ `mb_strtolower()` ở phía PHP và gán cứng `var quantity = 1;` trong hàm tính extras ở `booking.js`.
- **Suggested Investigation Direction:** Khôi phục kiểm tra `mb_strtolower($unit)` khi xác định `perPerson` trong `BookingController` và tính `quantity = $box.attr('data-per-person') === '1' ? guests : 1` trong `booking.js`.

## 7. Fix Acceptance Conditions & Retest Scope
- **Acceptance Conditions:** Đặt Tour 1 với 2 người lớn + 1 trẻ em và chọn 'Thêm phần chè cuối tour' (35.000đ/người) phải hiển thị và lưu tổng phụ thu = 105.000đ (3 × 35.000đ); phụ thu theo nhóm (500.000đ/nhóm) vẫn giữ quantity = 1.
- **Required Retest Cases:** `TC-05, UAT-09`
- **Required Regression Scope:** TC-06, TC-08, TC-09 (đặt tour có gói, kiểm tra giá khóa trên đơn)

---

## Xác minh độc lập QA/QC Round 2 (`localtour_project_recovery` @ `5fb5ba6`)

- **Ngày kiểm thử lại:** 2026-12-03
- **Build mục tiêu:** `localtour_project_recovery` commit `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (tag `recovery-run-01`), commit sửa lỗi `e9be321`
- **Trạng thái Round 1:** `Open`
- **Trạng thái Developer bàn giao:** `Fixed — Retest Pending`
- **Kết luận độc lập QA Round 2:** **`Verified`**
- **Bằng chứng Round 2:** `round2_http_db_qa.log (TC-05 PASS); round2_selenium_retests.log (SEL-DEF-001 PASS: 1.370.000đ = 2x); R2_TRN-DEF-001_booking_per_person_addon.png`
- **Nhận xét QA:** Xác nhận cả server-side (BookingController) và client-side (booking.js) tính đúng 2x phụ thu theo khách.

---

## Đóng hồ sơ — Kiểm định cuối cùng (`FINAL_VERIFICATION`)

- **Ngày kiểm định cuối cùng:** 2026-12-03
- **Build đóng hồ sơ:** `localtour_project_recovery` @ `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (`recovery-run-01`) — không thay đổi sau Developer Repair Run 1 (`DEV_FIX_SUMMARY.json`: `code_changes_made: false`, chấp thuận dừng sớm).
- **Trạng thái cuối cùng:** **`Verified`** (giữ nguyên xác nhận độc lập từ QA Round 2 + kiểm chứng lại Postman `29/29 PASS`, `php -l 182/182`, `tests/automated/run.php 8/8`, và `0` sai khác mã nguồn so với bản chuẩn `LocalTour_Project`).
