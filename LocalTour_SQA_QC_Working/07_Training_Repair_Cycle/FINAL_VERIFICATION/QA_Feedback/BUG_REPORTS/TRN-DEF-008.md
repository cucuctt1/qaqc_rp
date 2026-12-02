# TRN-DEF-008 — Gửi đánh giá tour từ chối nội dung có độ dài đúng ngưỡng tối thiểu (10 ký tự)

| Thuộc tính | Giá trị |
|---|---|
| **Defect ID** | `TRN-DEF-008` |
| **Classification** | Confirmed legacy-specific defect |
| **Reporter Role** | Independent Senior QA/QC Engineer (LocalTour QA/QC Department Agent) |
| **Discovery Date** | `2026-12-02` |
| **Testing Round** | Round 1 — Initial Legacy Assessment |
| **Application Version / Commit** | `localtour_project_legacy` @ `b6e648c` (`b6e648c2364455c2515c4c5ee6498f82f8b35ea2`) |
| **Environment ID** | `ENV-TRAIN-R1-LOCAL` (Windows 11, PHP 8.4.0, MariaDB 10.4.32 port 3309, `db_localtour_legacy_r1`, `http://127.0.0.1:8088`) |
| **Affected Module / Feature** | Customer Reviews — Khách hàng gửi đánh giá sau khi hoàn thành tour |
| **Requirement / US / TC / UAT** | Req: `FR-16, FR-35` · US: `US-15, US-36` · TC: `TC-36, TC-37` · UAT: `UAT-61` |
| **Test Tool & Method** | Node.js HTTP/DB Runner (round1_http_db_qa.mjs TC-36/TC-37) |
| **Severity** | **Medium** |
| **Priority** | **P2** |
| **Reproduction Frequency** | 100% (Always reproducible) |
| **Current Status** | `Open` |

## 1. Preconditions & Test Data
- **Test Account Role:** Customer
- **Preconditions:** Khách hàng có đơn đã hoàn thành (`completed`) đủ điều kiện đánh giá.
- **Test Data:** Nội dung đánh giá có đúng `ReviewModel::CONTENT_MIN_LENGTH` (10 ký tự)

## 2. Reproduction Steps
1. Mở form đánh giá cho đơn đã hoàn thành.
2. Chọn số sao hợp lệ (1–5) và nhập nội dung có độ dài đúng bằng `CONTENT_MIN_LENGTH` (10 ký tự).
3. Gửi đánh giá.

## 3. Observed Facts vs Expected Behavior
- **Expected Behavior (Normative Requirement):** Chấp nhận đánh giá độ dài đúng 10 ký tự và lưu trạng thái `pending` chờ duyệt (chỉ từ chối khi `< 10`).
- **Actual Behavior (Legacy `b6e648c`):** Hệ thống báo lỗi độ dài nội dung và từ chối lưu đánh giá (gây FAIL cả TC-36 và chuỗi kiểm duyệt TC-37 trong `round1_http_db_qa_clean.tap`).
- **Reference Application Behavior (`LocalTour_Project` `c3859d5`):** Bản tham chiếu kiểm tra `$length < ReviewModel::CONTENT_MIN_LENGTH`, chấp nhận đúng 10 ký tự.

## 4. Business & User Impact
Từ chối sai người dùng nhập đúng độ dài tối thiểu ghi trên hướng dẫn, phá vỡ chuỗi nghiệp vụ gửi & duyệt đánh giá.

## 5. Evidence References
- **Evidence IDs:** `EV-R1-009` (chi tiết đường dẫn và SHA-256 xem trong `../EVIDENCE_INDEX.csv`)

## 6. Technical Investigation Notes (Hypothesis — Non-Binding)
- **Suspected Component(s):** `src/app/controllers/ReviewController.php:148`
- **Root-Cause Hypothesis:** Điều kiện `$length < ReviewModel::CONTENT_MIN_LENGTH` bị đổi thành `<=`.
- **Suggested Investigation Direction:** Đổi `<=` thành `<` tại `ReviewController.php:148`.

## 7. Fix Acceptance Conditions & Retest Scope
- **Acceptance Conditions:** Đánh giá 10 ký tự được chấp nhận; đánh giá 9 ký tự bị từ chối; TC-36 và TC-37 PASS hoàn toàn.
- **Required Retest Cases:** `TC-36, TC-37, UAT-61`
- **Required Regression Scope:** TC-15 (hiển thị đánh giá đã duyệt và điểm trung bình)

---

## Xác minh độc lập QA/QC Round 2 (`localtour_project_recovery` @ `5fb5ba6`)

- **Ngày kiểm thử lại:** 2026-12-03
- **Build mục tiêu:** `localtour_project_recovery` commit `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (tag `recovery-run-01`), commit sửa lỗi `2674866`
- **Trạng thái Round 1:** `Open`
- **Trạng thái Developer bàn giao:** `Fixed — Retest Pending`
- **Kết luận độc lập QA Round 2:** **`Verified`**
- **Bằng chứng Round 2:** `round2_http_db_qa.log (TC-36 PASS: validates boundaries 9 vs 10 chars); ReviewController.php:148 verified (< CONTENT_MIN_LENGTH)`
- **Nhận xét QA:** Kiểm thử luồng thực tế TC-36 xác nhận 9 ký tự bị từ chối và đúng 10 ký tự được chấp nhận.

---

## Đóng hồ sơ — Kiểm định cuối cùng (`FINAL_VERIFICATION`)

- **Ngày kiểm định cuối cùng:** 2026-12-03
- **Build đóng hồ sơ:** `localtour_project_recovery` @ `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (`recovery-run-01`) — không thay đổi sau Developer Repair Run 1 (`DEV_FIX_SUMMARY.json`: `code_changes_made: false`, chấp thuận dừng sớm).
- **Trạng thái cuối cùng:** **`Verified`** (giữ nguyên xác nhận độc lập từ QA Round 2 + kiểm chứng lại Postman `29/29 PASS`, `php -l 182/182`, `tests/automated/run.php 8/8`, và `0` sai khác mã nguồn so với bản chuẩn `LocalTour_Project`).
