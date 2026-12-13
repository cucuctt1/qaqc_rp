# TRN-DEF-004 — Quản trị viên không thể duyệt hoàn tiền 100% (số tiền hoàn bằng đúng số tiền khách đã thanh toán)

| Thuộc tính | Giá trị |
|---|---|
| **Defect ID** | `TRN-DEF-004` |
| **Classification** | Confirmed legacy-specific defect |
| **Reporter Role** | Independent Senior QA/QC Engineer (LocalTour QA/QC Department Agent) |
| **Discovery Date** | `2026-12-02` |
| **Testing Round** | Round 1 — Initial Legacy Assessment |
| **Application Version / Commit** | `localtour_project_legacy` @ `b6e648c` (`b6e648c2364455c2515c4c5ee6498f82f8b35ea2`) |
| **Environment ID** | `ENV-TRAIN-R1-LOCAL` (Windows 11, PHP 8.4.0, MariaDB 10.4.32 port 3309, `db_localtour_legacy_r1`, `http://127.0.0.1:8088`) |
| **Affected Module / Feature** | Admin Change/Cancel Requests — Duyệt yêu cầu hủy tour và ghi nhận khoản hoàn tiền cho khách |
| **Requirement / US / TC / UAT** | Req: `FR-11` · US: `US-14` · TC: `TC-14` · UAT: `UAT-28` |
| **Test Tool & Method** | Node.js HTTP/DB Runner (round1_http_db_qa.mjs TC-14) |
| **Severity** | **High** |
| **Priority** | **P1** |
| **Reproduction Frequency** | 100% (Always reproducible) |
| **Current Status** | `Open` |

## 1. Preconditions & Test Data
- **Test Account Role:** Admin
- **Preconditions:** Khách đã thanh toán đơn và gửi yêu cầu hủy tour trong khung hoàn 100%; Admin đăng nhập `/admin/change-requests`.
- **Test Data:** Đơn đã thanh toán (`paid_now_vnd > 0`) có yêu cầu hủy từ khách; Admin nhập `refund = paid_now_vnd`

## 2. Reproduction Steps
1. Admin mở chi tiết yêu cầu hủy của đơn đã thanh toán.
2. Chọn 'Đồng ý hủy tour', nhập số tiền hoàn bằng đúng `paid_now_vnd`, nhập ghi chú và bấm 'Lưu kết quả'.

## 3. Observed Facts vs Expected Behavior
- **Expected Behavior (Normative Requirement):** Hệ thống chấp nhận số tiền hoàn trong đoạn `[0, paid_now_vnd]` (bao gồm hoàn 100% = `paid_now_vnd`), chuyển đơn sang `cancelled` và tạo bản ghi hoàn tiền.
- **Actual Behavior (Legacy `b6e648c`):** Hệ thống từ chối với lỗi validation `'Số tiền hoàn từ 0đ đến số khách đã thanh toán (...)'` ngay cả khi số tiền hoàn bằng đúng `paid_now_vnd`.
- **Reference Application Behavior (`LocalTour_Project` `c3859d5`):** Bản tham chiếu cho phép hoàn đúng 100% (`(int) $digits > $paid` mới từ chối).

## 4. Business & User Impact
Chặn quy trình hoàn tiền 100% khi khách hủy đúng hạn hoặc hủy do lỗi đơn vị tổ chức, gây sai lệch tài chính và tranh chấp khách hàng.

## 5. Evidence References
- **Evidence IDs:** `EV-R1-009` (chi tiết đường dẫn và SHA-256 xem trong `../EVIDENCE_INDEX.csv`)

## 6. Technical Investigation Notes (Hypothesis — Non-Binding)
- **Suspected Component(s):** `src/app/controllers/AdminChangeRequestController.php:120`
- **Root-Cause Hypothesis:** Điều kiện biên bị sửa thành `(int) $digits >= $paid` thay vì `(int) $digits > $paid`.
- **Suggested Investigation Direction:** Đổi `(int) $digits >= $paid` thành `(int) $digits > $paid` tại `AdminChangeRequestController.php:120`.

## 7. Fix Acceptance Conditions & Retest Scope
- **Acceptance Conditions:** Admin nhập `refund == paid_now_vnd` được chấp nhận; nhập `refund == paid_now_vnd + 1` vẫn bị từ chối.
- **Required Retest Cases:** `TC-14, UAT-28`
- **Required Regression Scope:** TC-24, TC-28 (đối chiếu hoàn tiền trong chi trả đơn vị tổ chức)

---

## Xác minh độc lập QA/QC Round 2 (`localtour_project_recovery` @ `5fb5ba6`)

- **Ngày kiểm thử lại:** 2026-12-03
- **Build mục tiêu:** `localtour_project_recovery` commit `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (tag `recovery-run-01`), commit sửa lỗi `0861105`
- **Trạng thái Round 1:** `Open`
- **Trạng thái Developer bàn giao:** `Fixed — Retest Pending`
- **Kết luận độc lập QA Round 2:** **`Verified`**
- **Bằng chứng Round 2:** `round2_boundary_retests.log (ok 1 PASS: exact 100% paid 1.440.000đ -> 303 approved; +1đ -> 422); round2_http_db_qa.log (TC-14 PASS)`
- **Nhận xét QA:** Kiểm chứng biên chính xác: refund == paid_now_vnd trả 303 và cập nhật approved; refund == paid_now_vnd + 1 trả 422.

---

## Đóng hồ sơ — Kiểm định cuối cùng (`FINAL_VERIFICATION`)

- **Ngày kiểm định cuối cùng:** 2026-12-03
- **Build đóng hồ sơ:** `localtour_project_recovery` @ `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (`recovery-run-01`) — không thay đổi sau Developer Repair Run 1 (`DEV_FIX_SUMMARY.json`: `code_changes_made: false`, chấp thuận dừng sớm).
- **Trạng thái cuối cùng:** **`Verified`** (giữ nguyên xác nhận độc lập từ QA Round 2 + kiểm chứng lại Postman `29/29 PASS`, `php -l 182/182`, `tests/automated/run.php 8/8`, và `0` sai khác mã nguồn so với bản chuẩn `LocalTour_Project`).
